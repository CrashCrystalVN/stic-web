"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Cookie, Globe, Laptop, ShieldCheck, X } from "lucide-react";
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

  // Run Firebase Analytics + consented Firestore visitor telemetry asynchronously during idle time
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

  const handleChoice = useCallback((choice: "granted" | "denied") => {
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
  }, [clearTelemetryStorage]);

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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === "vi" ? "Đồng ý Cookie và thu thập thông tin" : "Cookie and Data Collection Consent"}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-md"
    >
      <div className="w-[90vw] max-h-[90dvh] h-[90dvh] flex flex-col justify-between rounded-3xl bg-white/95 dark:bg-[#0f172a]/95 border border-slate-200/90 dark:border-white/15 shadow-2xl shadow-slate-950/30 dark:shadow-black/80 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-10 py-5 sm:py-6 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950/70 border border-blue-200/70 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Cookie className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <span>{lang === "vi" ? "Cookie & Quyền thu thập thông tin" : "Cookies & Data Collection"}</span>
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {lang === "vi"
                  ? "STIC Web · Minh bạch quyền riêng tư & bảo mật truy cập"
                  : "STIC Web · Privacy & Security Transparency"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleChoice("denied")}
            aria-label={lang === "vi" ? "Đóng và từ chối" : "Close and decline"}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-6 sm:py-8 flex flex-col">
          <div className="my-auto flex flex-col gap-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200 font-medium">
              {lang === "vi"
                ? "Bấm \"Chấp nhận Cookie\" để cấp quyền cho STIC sử dụng Cookie (Google Analytics), ghi nhận IP, vị trí địa lý (bao gồm tọa độ/địa chỉ GPS nếu bạn cho phép quyền Vị trí của trình duyệt) và thông số thiết bị nhằm phục vụ bảo mật & thống kê."
                : "Click \"Accept Cookies\" to allow STIC to use Cookies (Google Analytics) and log your IP, location (including GPS coordinates/address if you grant browser Location permission), and device/browser telemetry for security & analytics."}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {lang === "vi"
                ? "Mọi dữ liệu kỹ thuật được bảo vệ bởi Firestore Security Rules và chỉ tài khoản Quản trị viên (Admin) được xác thực mới có thể xem."
                : "All technical logs are protected by Firestore Security Rules and strictly restricted to verified Administrators."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {lang === "vi" ? "1. Cookie thiết yếu" : "1. Essential Cookies"}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === "vi"
                  ? "Lưu tùy chọn ngôn ngữ (VI/EN), giao diện sáng/tối, bộ đếm lượt truy cập và lựa chọn cookie của bạn."
                  : "Stores your language preference (VI/EN), dark/light theme, visit counter, and consent status."}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Globe className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {lang === "vi" ? "2. Mạng, IP & Vị trí" : "2. Network, IP & Location"}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === "vi"
                  ? "Địa chỉ IP (IPv4/IPv6), thành phố/mã bưu chính, nhà mạng (ISP/ASN), tốc độ kết nối, và tọa độ/địa chỉ GPS nếu bạn cho phép quyền Vị trí của trình duyệt."
                  : "Public IP (IPv4/IPv6), city/postal code, ISP/ASN, connection speed, plus GPS coordinates/address if you allow browser Location access."}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <Laptop className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {lang === "vi" ? "3. Thiết bị & GA4" : "3. Device & GA4"}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === "vi"
                  ? "Hệ điều hành & phiên bản, dòng máy, CPU/RAM/GPU, tình trạng pin, màn hình/HDR, trình duyệt, thời gian tải trang & Google Analytics."
                  : "OS & version, device model, CPU/RAM/GPU, battery level, screen/HDR, browser hints, page timing & Google Analytics."}
              </p>
            </div>
          </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 sm:px-10 py-5 sm:py-6 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-950/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {lang === "vi"
              ? "Bạn có thể thay đổi lại tại Cài đặt Cookie ở chân trang. Xem "
              : "You can change this anytime via Cookie Settings in the footer. Read our "}
            <Link
              href="/privacy"
              onClick={() => setIsBannerOpen(false)}
              className="font-semibold text-blue-600 dark:text-blue-400 underline underline-offset-2"
            >
              {lang === "vi" ? "Chính sách Quyền riêng tư" : "Privacy Policy"}
            </Link>
            .
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleChoice("denied")}
              className="px-5 py-3 rounded-xl bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-colors cursor-pointer"
            >
              {lang === "vi" ? "Chỉ dùng thiết yếu" : "Essential Only"}
            </button>
            <button
              type="button"
              onClick={() => handleChoice("granted")}
              className="px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-600/25 transition-colors cursor-pointer"
            >
              {lang === "vi" ? "Chấp nhận Cookie" : "Accept Cookies"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
