"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Cookie, Globe, Laptop, Lock, ShieldCheck, UserCheck, X } from "lucide-react";
import { useLang } from "@/context/LangContext";
import {
  CONSENT_STORAGE_KEY,
  logConsentedVisitor,
  syncFirebaseAnalytics,
  type TelemetryConsentState,
} from "@/lib/visitorTelemetry";

const CONSENT_COOKIE_NAME = "stic_cookie_consent";
const CONSENT_MAX_AGE_SEC = 60 * 60 * 24 * 180; // 180 days

function readCookieConsent(): TelemetryConsentState | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${CONSENT_COOKIE_NAME}=`));
  if (!match) return null;
  const val = match.split("=")[1];
  if (val === "granted" || val === "denied") return val;
  return null;
}

function writeCookieConsent(choice: "granted" | "denied"): void {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE_NAME}=${choice}; Max-Age=${CONSENT_MAX_AGE_SEC}; Path=/; SameSite=Lax${secure}`;
}

export function VisitorTracker() {
  const pathname = usePathname() || "/";
  const { lang } = useLang();
  const { resolvedTheme } = useTheme();
  const [consent, setConsent] = useState<TelemetryConsentState>("unset");
  const [isBannerOpen, setIsBannerOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const promptGpsRef = useRef(false);
  const langRef = useRef(lang);
  const themeRef = useRef(resolvedTheme);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  // Read saved cookie/storage consent preference (and respect Do-Not-Track on first visit)
  useEffect(() => {
    let initial: TelemetryConsentState = "unset";
    try {
      const fromCookie = readCookieConsent();
      const fromStorage = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (fromCookie) {
        initial = fromCookie;
      } else if (fromStorage === "granted" || fromStorage === "denied") {
        initial = fromStorage;
      } else if (navigator.doNotTrack === "1") {
        initial = "denied";
      }
    } catch {
      initial = "unset";
    }

    setConsent(initial);
    setIsBannerOpen(initial === "unset");
    setReady(true);

    const handleOpenSettings = () => {
      setIsBannerOpen(true);
    };
    window.addEventListener("stic:open-cookie-banner", handleOpenSettings);
    return () => window.removeEventListener("stic:open-cookie-banner", handleOpenSettings);
  }, []);

  // Run Firebase Analytics + consented Firestore visitor telemetry strictly after window.load + idle
  useEffect(() => {
    if (!ready) return;

    if (consent !== "granted") {
      if (consent === "denied") {
        void syncFirebaseAnalytics("denied", pathname);
      }
      return;
    }

    let timerId: ReturnType<typeof setTimeout> | null = null;
    let idleId: number | null = null;
    let loadHandler: (() => void) | null = null;
    const shouldPromptGps = promptGpsRef.current;

    const runTelemetry = () => {
      timerId = setTimeout(() => {
        promptGpsRef.current = false;
        void syncFirebaseAnalytics("granted", pathname);
        void logConsentedVisitor(pathname, langRef.current, themeRef.current, {
          promptGps: shouldPromptGps,
        });
      }, shouldPromptGps ? 0 : 250);
    };

    const win = window as unknown as {
      requestIdleCallback?: (fn: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const scheduleTelemetry = () => {
      if (shouldPromptGps) {
        runTelemetry();
      } else if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(runTelemetry, { timeout: 2500 });
      } else {
        runTelemetry();
      }
    };

    if (shouldPromptGps || document.readyState === "complete") {
      scheduleTelemetry();
    } else {
      loadHandler = () => scheduleTelemetry();
      window.addEventListener("load", loadHandler, { once: true });
    }

    return () => {
      if (loadHandler) window.removeEventListener("load", loadHandler);
      if (timerId) clearTimeout(timerId);
      if (idleId !== null && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
    };
  }, [ready, consent, pathname]);

  const clearTelemetryStorage = useCallback(() => {
    try {
      localStorage.removeItem("stic_telemetry_visit_meta_v1");
      sessionStorage.removeItem("stic_telemetry_geo_v1");
      sessionStorage.removeItem("stic_telemetry_gps_v1");
      sessionStorage.removeItem("stic_telemetry_paths_v1");
      sessionStorage.removeItem("stic_telemetry_session_v1");
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleChoice = useCallback(
    (choice: "granted" | "denied") => {
      promptGpsRef.current = choice === "granted";
      writeCookieConsent(choice);
      try {
        localStorage.setItem(CONSENT_STORAGE_KEY, choice);
      } catch {
        // ignore storage errors
      }
      if (choice === "denied") {
        clearTelemetryStorage();
      }
      setConsent(choice);
      setIsBannerOpen(false);
    },
    [clearTelemetryStorage]
  );

  useEffect(() => {
    if (!ready || !isBannerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleChoice("denied");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [ready, isBannerOpen, handleChoice]);

  if (!ready || !isBannerOpen) {
    return null;
  }

  const isVi = lang === "vi";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isVi ? "Trước khi bạn tiếp tục vào STIC Web" : "Before you continue to STIC Web"}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md"
    >
      <div className="w-[90vw] max-h-[90dvh] h-[90dvh] flex flex-col justify-between rounded-3xl bg-white/95 dark:bg-[#0f172a]/95 border border-slate-200/90 dark:border-white/15 shadow-2xl shadow-slate-950/35 dark:shadow-black/80 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-10 py-4 sm:py-5 border-b border-slate-200/80 dark:border-slate-800/80 shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950/70 border border-blue-200/70 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Cookie className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <span>{isVi ? "Trước khi bạn tiếp tục vào STIC Web" : "Before you continue to STIC Web"}</span>
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isVi
                  ? "CLB Khoa học Kỹ thuật STIC · Google Consent Mode v2 & Nghị định 13/2023/NĐ-CP"
                  : "STIC Science & Technology Club · Google Consent Mode v2 & Decree 13/2023/ND-CP"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleChoice("denied")}
            aria-label={isVi ? "Đóng và chỉ dùng thiết yếu" : "Close and use essential only"}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Long-Form Google-Standard Disclosure */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-6 space-y-6 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <p className="text-slate-800 dark:text-slate-200 font-medium">
            {isVi
              ? "Chúng tôi sử dụng cookie và bộ nhớ trình duyệt để duy trì hoạt động ổn định của website CLB KHKT STIC, bảo vệ hệ thống trước lưu lượng bất thường và đo lường trải nghiệm truy cập nếu bạn đồng ý."
              : "We use cookies and browser storage to deliver and maintain the STIC Club website, protect against spam or abuse, and measure audience engagement and site statistics if you consent."}
          </p>

          {/* Section 1: Essential */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{isVi ? "1. Cookie & Dữ liệu thiết yếu (luôn hoạt động để chạy web)" : "1. Essential Cookies & Data (always active for core site functions)"}</span>
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
              <li>{isVi ? "Cung cấp và duy trì các trang thông tin CLB, biểu mẫu tuyển thành viên GEN 1.0 và khả năng tải nhanh qua Service Worker." : "Deliver and maintain club pages, the GEN 1.0 recruitment form, and fast asset caching via Service Worker."}</li>
              <li>{isVi ? "Ghi nhớ tùy chọn giao diện sáng/tối, ngôn ngữ (VI/EN) và lựa chọn đồng ý cookie của bạn trong 180 ngày." : "Remember your dark/light theme, language preference (VI/EN), and cookie consent choice for 180 days."}</li>
              <li>{isVi ? "Phát hiện sự cố kỹ thuật và ngăn chặn hành vi spam, giả mạo hoặc tấn công từ chối dịch vụ." : "Track outages and protect against spam, fraud, and service abuse."}</li>
            </ul>
          </div>

          {/* Section 2: Accept All vs Reject All */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/70 dark:border-blue-800/50 space-y-2.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>{isVi ? "2. Nếu bạn chọn \"Chấp nhận tất cả\"" : "2. If you choose \"Accept all\""}</span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isVi
                  ? "Ngoài các chức năng thiết yếu, chúng tôi sẽ kích hoạt:"
                  : "In addition to essential functions, we will enable:"}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                <li>
                  <strong>Google Analytics 4 (Consent Mode):</strong>{" "}
                  {isVi ? "Đo lường lượt xem trang, thời lượng phiên và tương tác tổng hợp." : "Measure page views, session engagement, and aggregate site statistics."}
                </li>
                <li>
                  <strong>{isVi ? "Mạng & Địa chỉ IP:" : "Network & IP Metadata:"}</strong>{" "}
                  {isVi ? "IP công khai (IPv4/IPv6), nhà mạng (ISP/ASN), thành phố, mã bưu chính và tọa độ ước tính qua ipwho.is / ipapi.co." : "Public IP (IPv4/IPv6), ISP/ASN, city, postal code, and coarse region via ipwho.is / ipapi.co."}
                </li>
                <li>
                  <strong>{isVi ? "Thông số thiết bị & hiệu năng:" : "Device & Performance Telemetry:"}</strong>{" "}
                  {isVi ? "Hệ điều hành, dòng máy, CPU/RAM/GPU WebGL, kích thước màn hình/HDR, tình trạng pin, tốc độ mạng và TTFB/PageLoad." : "OS version, device model, CPU/RAM/WebGL GPU, screen/HDR, battery, network speed, and TTFB/PageLoad."}
                </li>
                <li>
                  <strong>{isVi ? "Vị trí GPS chính xác (tùy chọn bổ sung):" : "Precise Browser GPS (optional secondary prompt):"}</strong>{" "}
                  {isVi ? "Trình duyệt sẽ hỏi thêm quyền Vị trí; chỉ khi bạn bấm Cho phép thì tọa độ & địa chỉ chi tiết (Nominatim / BigDataCloud) mới được ghi nhận." : "Your browser will ask separately for Location permission; exact GPS coordinates/address (Nominatim / BigDataCloud) are only logged if you allow it."}
                </li>
              </ul>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Laptop className="w-4 h-4 text-slate-600 dark:text-slate-400 shrink-0" />
                <span>{isVi ? "3. Nếu bạn chọn \"Từ chối tất cả\"" : "3. If you choose \"Reject all\""}</span>
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <li>{isVi ? "Không bật Google Analytics 4 (giữ analytics_storage ở trạng thái từ chối)." : "Google Analytics 4 remains disabled (analytics_storage stays denied)."}</li>
                <li>{isVi ? "Không gọi các API tra cứu IP, không gửi thông số thiết bị lên Cloud Firestore và không hỏi quyền GPS." : "No IP lookup APIs are called, no device telemetry is sent to Firestore, and no GPS prompt is shown."}</li>
                <li>{isVi ? "Tự động xóa sạch mọi khóa telemetry cục bộ (lịch sử phiên, cache IP/GPS, bộ đếm lượt) đã lưu trên trình duyệt trước đó." : "Automatically purges all prior local telemetry keys (session, cached IP/GPS, visit counter) from browser storage."}</li>
              </ul>

              <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 space-y-1.5">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>{isVi ? "Bảo vệ học sinh dưới 16 tuổi & Xử lý dữ liệu" : "Protection for Students Under 16 & Data Handling"}</span>
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {isVi
                    ? "Theo Nghị định 13/2023/NĐ-CP, học sinh dưới 16 tuổi cần có sự đồng ý của cha, mẹ hoặc người giám hộ trước khi đồng ý thu thập dữ liệu nhạy cảm/GPS hoặc nộp đơn. Dữ liệu có thể được xử lý trên hạ tầng Google Firebase / GitHub Pages đặt tại nước ngoài; toàn bộ log trong Firestore bị khóa quyền đọc, chỉ Quản trị viên (Admin) xác thực mới truy cập được."
                    : "Under Vietnam Decree 13/2023/ND-CP, students under 16 must obtain parental/guardian consent before consenting to sensitive/GPS data collection or applying. Data may be processed on Google Firebase / GitHub Pages outside Vietnam; all Firestore logs are strictly admin-only."}
                </p>
              </div>
            </div>
          </div>

          {/* Section 4: Cookie & Storage Inventory Table */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {isVi ? "4. Danh mục Cookie & Bộ nhớ trình duyệt được sử dụng" : "4. Cookie & Browser Storage Inventory"}
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr className="bg-slate-100/90 dark:bg-slate-950/70 text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                    <th className="py-2.5 px-3 font-semibold">{isVi ? "Tên khóa" : "Key Name"}</th>
                    <th className="py-2.5 px-3 font-semibold">{isVi ? "Loại" : "Type"}</th>
                    <th className="py-2.5 px-3 font-semibold">{isVi ? "Thời hạn" : "Duration"}</th>
                    <th className="py-2.5 px-3 font-semibold">{isVi ? "Mục đích" : "Purpose"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70 bg-white/70 dark:bg-slate-900/40">
                  <tr>
                    <td className="py-2 px-3 font-mono font-medium">stic_cookie_consent</td>
                    <td className="py-2 px-3">Cookie (Lax)</td>
                    <td className="py-2 px-3">{isVi ? "180 ngày" : "180 days"}</td>
                    <td className="py-2 px-3">{isVi ? "Lưu lựa chọn đồng ý hoặc từ chối cookie" : "Stores your cookie consent decision"}</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-mono font-medium">stic_lang_v2 / theme</td>
                    <td className="py-2 px-3">localStorage</td>
                    <td className="py-2 px-3">{isVi ? "Đến khi xóa" : "Persistent"}</td>
                    <td className="py-2 px-3">{isVi ? "Lưu ngôn ngữ VI/EN và giao diện sáng/tối" : "Stores VI/EN language and dark/light theme"}</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-mono font-medium">_ga, _ga_*</td>
                    <td className="py-2 px-3">Cookie (GA4)</td>
                    <td className="py-2 px-3">{isVi ? "Tối đa 2 năm" : "Up to 2 years"}</td>
                    <td className="py-2 px-3">{isVi ? "Thống kê Google Analytics (chỉ khi Chấp nhận)" : "Google Analytics statistics (only if Accepted)"}</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-mono font-medium">stic_telemetry_*</td>
                    <td className="py-2 px-3">session/localStorage</td>
                    <td className="py-2 px-3">{isVi ? "Phiên / Xóa khi từ chối" : "Session / Cleared on reject"}</td>
                    <td className="py-2 px-3">{isVi ? "Tránh ghi trùng IP/GPS nhiều lần trong 1 phiên" : "Prevents duplicate IP/GPS logging within a session"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sticky Footer Actions */}
        <div className="px-6 sm:px-10 py-4 sm:py-5 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-950/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-600 dark:text-slate-400 space-y-0.5">
            <p>
              {isVi ? "Xem đầy đủ tại " : "Read our full "}
              <Link
                href="/privacy"
                onClick={() => setIsBannerOpen(false)}
                className="font-semibold text-blue-600 dark:text-blue-400 underline underline-offset-2"
              >
                {isVi ? "Chính sách Quyền riêng tư (/privacy)" : "Privacy Policy (/privacy)"}
              </Link>
              {" · "}
              <a href="mailto:clbstic@gmail.com" className="underline hover:text-blue-600 dark:hover:text-blue-400">
                clbstic@gmail.com
              </a>
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {isVi
                ? "Bạn luôn có thể thay đổi lựa chọn ở mục Cài đặt Cookie dưới chân trang."
                : "You can change your choice anytime via Cookie Settings in the footer."}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleChoice("denied")}
              className="px-5 py-2.5 rounded-xl bg-slate-200/90 dark:bg-slate-800 hover:bg-slate-300/90 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              {isVi ? "Từ chối tất cả" : "Reject all"}
            </button>
            <button
              type="button"
              onClick={() => handleChoice("granted")}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-600/25 transition-colors cursor-pointer"
            >
              {isVi ? "Chấp nhận tất cả" : "Accept all"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
