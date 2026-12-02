"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Cookie, ChevronDown, ChevronUp, ShieldCheck, X } from "lucide-react";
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
  const [showDetails, setShowDetails] = useState(false);
  const [ready, setReady] = useState(false);
  const promptGpsRef = useRef(false);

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

    const shouldPromptGps = promptGpsRef.current;
    promptGpsRef.current = false;

    const runTelemetry = () => {
      timerId = setTimeout(() => {
        void syncFirebaseAnalytics("granted", pathname);
        void logConsentedVisitor(pathname, lang, resolvedTheme, {
          promptGps: shouldPromptGps,
        });
      }, shouldPromptGps ? 0 : 250);
    };

    const win = window as unknown as {
      requestIdleCallback?: (fn: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(runTelemetry, { timeout: 2500 });
    } else {
      runTelemetry();
    }

    return () => {
      if (timerId) clearTimeout(timerId);
      if (idleId !== null && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
    };
  }, [ready, consent, pathname, lang, resolvedTheme]);

  const handleChoice = (choice: "granted" | "denied") => {
    promptGpsRef.current = choice === "granted";
    writeCookieConsent(choice);
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // ignore storage errors
    }
    setConsent(choice);
    setIsBannerOpen(false);
    setShowDetails(false);
  };

  if (!ready || !isBannerOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-label={lang === "vi" ? "Đồng ý Cookie và thu thập thông tin" : "Cookie and Data Collection Consent"}
      className="fixed bottom-3 left-3 right-3 sm:left-5 sm:right-auto sm:max-w-md z-50 rounded-2xl bg-white/95 dark:bg-[#0f172a]/95 border border-slate-200/90 dark:border-white/15 shadow-2xl shadow-slate-900/15 dark:shadow-black/60 p-4 backdrop-blur-md"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-200/70 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
          <Cookie className="w-4 h-4" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>{lang === "vi" ? "Cookie & Quyền thu thập thông tin" : "Cookies & Data Collection"}</span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            </p>
            <button
              type="button"
              onClick={() => handleChoice("denied")}
              aria-label={lang === "vi" ? "Đóng và từ chối" : "Close and decline"}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
            {lang === "vi"
              ? "Bấm \"Chấp nhận Cookie\" để cấp quyền cho STIC sử dụng Cookie (Google Analytics) và lưu lại IP, vùng địa lý, thiết bị/trình duyệt theo chuẩn Google nhằm bảo mật & thống kê."
              : "Click \"Accept Cookies\" to allow STIC to use Cookies (Google Analytics) and log your IP, coarse region, and device/browser telemetry per Google standards for security & analytics."}
          </p>

          {/* Expandable details */}
          <button
            type="button"
            onClick={() => setShowDetails((prev) => !prev)}
            className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            <span>{lang === "vi" ? "Chi tiết dữ liệu thu thập" : "What we collect"}</span>
            {showDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {showDetails && (
            <div className="mt-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-[10px] leading-relaxed text-slate-600 dark:text-slate-300 space-y-1">
              <p>
                • <strong>{lang === "vi" ? "Cookie thiết yếu:" : "Essential:"}</strong>{" "}
                {lang === "vi" ? "Lưu ngôn ngữ, giao diện sáng/tối, số lần truy cập và lựa chọn cookie." : "Theme, language, visit count, and consent preference."}
              </p>
              <p>
                • <strong>{lang === "vi" ? "Mạng, IP & Vị trí:" : "Network, IP & Location:"}</strong>{" "}
                {lang === "vi" ? "IP (v4/v6), thành phố/mã bưu chính, nhà mạng (ISP/ASN), tốc độ mạng, và tọa độ/địa chỉ GPS nếu bạn cho phép quyền Vị trí của trình duyệt." : "Public IP (v4/v6), city/postal code, ISP/ASN, connection speed, plus GPS coordinates/address if you grant browser Location permission."}
              </p>
              <p>
                • <strong>{lang === "vi" ? "Thiết bị & Google Analytics:" : "Device & GA4:"}</strong>{" "}
                {lang === "vi" ? "Hệ điều hành & phiên bản, dòng máy, CPU/RAM/GPU, pin, màn hình/HDR, trình duyệt, thời gian tải trang (chỉ Admin xem được)." : "OS & version, device model, CPU/RAM/GPU, battery, screen/HDR, browser, page load timing (admin-only)."}
              </p>
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleChoice("granted")}
              className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold shadow-sm shadow-blue-600/20 transition-colors cursor-pointer"
            >
              {lang === "vi" ? "Chấp nhận Cookie" : "Accept Cookies"}
            </button>
            <button
              type="button"
              onClick={() => handleChoice("denied")}
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-semibold transition-colors cursor-pointer"
            >
              {lang === "vi" ? "Chỉ dùng thiết yếu" : "Essential Only"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
