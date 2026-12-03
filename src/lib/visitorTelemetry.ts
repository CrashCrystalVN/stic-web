"use client";

import { getFirebaseApp, getFirebaseDb } from "@/lib/firebase";

export type TelemetryConsentState = "granted" | "denied" | "unset";

export const CONSENT_STORAGE_KEY = "stic_telemetry_consent_v1";
const SESSION_ID_KEY = "stic_telemetry_session_v1";
const IP_CACHE_KEY = "stic_telemetry_geo_v1";
const GPS_CACHE_KEY = "stic_telemetry_gps_v1";
const LOGGED_PATHS_KEY = "stic_telemetry_paths_v1";
const VISIT_META_KEY = "stic_telemetry_visit_meta_v1";
const MAX_LOGS_PER_SESSION = 15;
const GSHEETS_WEBHOOK_URL = process.env.NEXT_PUBLIC_GSHEETS_WEBHOOK_URL || "";
const inFlightPaths = new Set<string>();

interface GeoSnapshot {
  ip: string;
  ipVersion?: string;
  continent?: string;
  country?: string;
  countryCode?: string;
  region?: string;
  city?: string;
  postalCode?: string;
  ipTimezone?: string;
  isp?: string;
  ispOrg?: string;
  ispDomain?: string;
  asn?: string;
  approxLat?: number;
  approxLng?: number;
}

interface PreciseGpsSnapshot {
  gpsLat?: number;
  gpsLng?: number;
  gpsAccuracyMeters?: number;
  gpsAddress?: string;
  locationSource: "browser-gps" | "ip-approx";
}

interface BatteryManagerLike {
  level?: number;
  charging?: boolean;
}

interface NavigatorWithExtras extends Navigator {
  deviceMemory?: number;
  connection?: {
    effectiveType?: string;
    downlink?: number;
    rtt?: number;
    saveData?: boolean;
  };
  userAgentData?: {
    platform?: string;
    mobile?: boolean;
    brands?: Array<{ brand: string; version: string }>;
    getHighEntropyValues?: (hints: string[]) => Promise<{
      platform?: string;
      platformVersion?: string;
      architecture?: string;
      model?: string;
      bitness?: string;
    }>;
  };
  getBattery?: () => Promise<BatteryManagerLike>;
}

function clampStr(value: unknown, maxLen: number): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, maxLen);
}

function clampNum(value: unknown, min: number, max: number): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value)) return undefined;
  return Math.min(max, Math.max(min, value));
}

function getOrCreateSessionId(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_ID_KEY);
    if (existing && existing.length >= 8) return existing.slice(0, 100);
    const id =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `stic-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(SESSION_ID_KEY, id);
    return id;
  } catch {
    return `stic-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function getAndUpdateVisitMeta(): { visitCount?: number; firstVisitedAt?: string } {
  try {
    const raw = localStorage.getItem(VISIT_META_KEY);
    const nowIso = new Date().toISOString();
    if (raw) {
      const parsed = JSON.parse(raw) as { count?: number; firstVisitedAt?: string };
      const nextCount = clampNum((parsed.count || 0) + 1, 1, 1000000) ?? 1;
      const first = clampStr(parsed.firstVisitedAt, 64) || nowIso;
      localStorage.setItem(VISIT_META_KEY, JSON.stringify({ count: nextCount, firstVisitedAt: first }));
      return { visitCount: nextCount, firstVisitedAt: first };
    }
    localStorage.setItem(VISIT_META_KEY, JSON.stringify({ count: 1, firstVisitedAt: nowIso }));
    return { visitCount: 1, firstVisitedAt: nowIso };
  } catch {
    return {};
  }
}

function detectDeviceCategory(width: number, ua: string): string {
  const lowerUa = ua.toLowerCase();
  if (/smart-tv|smarttv|googletv|appletv|hbbtv|tizen|web0s|bravia|roku/.test(lowerUa) || (width >= 1920 && /tv/.test(lowerUa))) {
    return "tv";
  }
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/.test(lowerUa) || (width >= 768 && width <= 1024 && navigator.maxTouchPoints > 0)) {
    return "tablet";
  }
  if (/mobi|iphone|ipod|android.*mobile|windows phone/.test(lowerUa) || width < 768) {
    return "mobile";
  }
  return "desktop";
}

function detectIpVersion(ip: string): string {
  if (ip.includes(":")) return "IPv6";
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) return "IPv4";
  return "unknown";
}

function getGpuInfo(): { gpuVendor?: string; gpuRenderer?: string } {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      (canvas.getContext("webgl2") as WebGLRenderingContext | null) ||
      (canvas.getContext("webgl") as WebGLRenderingContext | null);
    if (!gl) return {};
    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    if (debugInfo) {
      const vendor = gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL);
      const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      return {
        gpuVendor: clampStr(vendor, 120),
        gpuRenderer: clampStr(renderer, 200),
      };
    }
    return {
      gpuVendor: clampStr(gl.getParameter(gl.VENDOR), 120),
      gpuRenderer: clampStr(gl.getParameter(gl.RENDERER), 200),
    };
  } catch {
    return {};
  }
}

function getDisplayCapabilities(): {
  osColorScheme?: string;
  prefersReducedMotion?: boolean;
  hdrSupported?: boolean;
  colorGamut?: string;
  hoverCapable?: boolean;
  pointerType?: string;
  displayMode?: string;
} {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return {};
  }
  try {
    const mm = window.matchMedia.bind(window);
    const colorGamut = mm("(color-gamut: rec2020)").matches
      ? "rec2020"
      : mm("(color-gamut: p3)").matches
      ? "p3"
      : mm("(color-gamut: srgb)").matches
      ? "srgb"
      : undefined;

    const pointerType = mm("(pointer: fine)").matches
      ? "fine"
      : mm("(pointer: coarse)").matches
      ? "coarse"
      : mm("(pointer: none)").matches
      ? "none"
      : undefined;

    const displayMode = mm("(display-mode: standalone)").matches
      ? "standalone"
      : mm("(display-mode: fullscreen)").matches
      ? "fullscreen"
      : "browser";

    return {
      osColorScheme: mm("(prefers-color-scheme: dark)").matches ? "dark" : "light",
      prefersReducedMotion: mm("(prefers-reduced-motion: reduce)").matches,
      hdrSupported: mm("(dynamic-range: high)").matches,
      colorGamut,
      hoverCapable: mm("(hover: hover)").matches,
      pointerType,
      displayMode,
    };
  } catch {
    return {};
  }
}

function getNavigationTimings(): { ttfbMs?: number; pageLoadMs?: number } {
  try {
    const entries = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    if (!entries || entries.length === 0) return {};
    const nav = entries[0];
    const ttfb = nav.responseStart > 0 && nav.requestStart >= 0 ? Math.round(nav.responseStart - nav.requestStart) : undefined;
    const loadEnd = nav.loadEventEnd > 0 ? nav.loadEventEnd : nav.domContentLoadedEventEnd;
    const pageLoad = loadEnd > 0 ? Math.round(loadEnd - nav.startTime) : undefined;
    return {
      ttfbMs: clampNum(ttfb, 0, 600000),
      pageLoadMs: clampNum(pageLoad, 0, 600000),
    };
  } catch {
    return {};
  }
}

async function fetchWithTimeout(url: string, timeoutMs = 3500): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal, cache: "no-store" });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Fetches visitor's public IP and coarse geo metadata using public HTTPS APIs.
 * Cached in sessionStorage to avoid redundant lookups on SPA route transitions.
 */
async function getVisitorGeo(): Promise<GeoSnapshot> {
  try {
    const cached = sessionStorage.getItem(IP_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as GeoSnapshot;
      if (parsed?.ip && parsed.ip !== "unavailable") {
        return parsed;
      }
    }
  } catch {
    // ignore storage read failure
  }

  let geo: GeoSnapshot = { ip: "unavailable", ipVersion: "unknown" };

  try {
    const res = await fetchWithTimeout("https://ipwho.is/", 3500);
    if (res.ok) {
      const data = await res.json();
      if (data && data.success !== false && typeof data.ip === "string" && data.ip.length >= 3) {
        geo = {
          ip: data.ip,
          ipVersion: detectIpVersion(data.ip),
          continent: clampStr(data.continent, 64),
          country: clampStr(data.country, 100),
          countryCode: clampStr(data.country_code, 16),
          region: clampStr(data.region, 120),
          city: clampStr(data.city, 120),
          postalCode: clampStr(data.postal, 32),
          ipTimezone: clampStr(data.timezone?.id, 100),
          isp: clampStr(data.connection?.isp || data.connection?.org, 200),
          ispOrg: clampStr(data.connection?.org, 200),
          ispDomain: clampStr(data.connection?.domain, 150),
          asn: data.connection?.asn ? clampStr(String(data.connection.asn), 64) : undefined,
          approxLat: clampNum(data.latitude, -90, 90),
          approxLng: clampNum(data.longitude, -180, 180),
        };
      }
    }
  } catch {
    // fallback below
  }

  if (geo.ip === "unavailable" || !geo.city || !geo.postalCode) {
    try {
      const res = await fetchWithTimeout("https://ipapi.co/json/", 3500);
      if (res.ok) {
        const data = await res.json();
        if (data && !data.error && typeof data.ip === "string" && data.ip.length >= 3) {
          geo = {
            ip: geo.ip !== "unavailable" ? geo.ip : data.ip,
            ipVersion: geo.ipVersion && geo.ipVersion !== "unknown" ? geo.ipVersion : detectIpVersion(data.ip),
            continent: geo.continent || clampStr(data.continent_code, 64),
            country: geo.country || clampStr(data.country_name, 100),
            countryCode: geo.countryCode || clampStr(data.country_code, 16),
            region: geo.region || clampStr(data.region, 120),
            city: geo.city || clampStr(data.city, 120),
            postalCode: geo.postalCode || clampStr(data.postal, 32),
            ipTimezone: geo.ipTimezone || clampStr(data.timezone, 100),
            isp: geo.isp || clampStr(data.org, 200),
            ispOrg: geo.ispOrg || clampStr(data.org, 200),
            ispDomain: geo.ispDomain,
            asn: geo.asn || clampStr(data.asn, 64),
            approxLat: geo.approxLat ?? clampNum(data.latitude, -90, 90),
            approxLng: geo.approxLng ?? clampNum(data.longitude, -180, 180),
          };
        }
      }
    } catch {
      // fallback below
    }
  }

  if (geo.ip === "unavailable") {
    try {
      const res = await fetchWithTimeout("https://api64.ipify.org?format=json", 3000);
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.ip === "string" && data.ip.length >= 3) {
          geo = {
            ip: data.ip,
            ipVersion: detectIpVersion(data.ip),
          };
        }
      }
    } catch {
      // fallback unavailable
    }
  }

  try {
    if (geo.ip !== "unavailable") {
      sessionStorage.setItem(IP_CACHE_KEY, JSON.stringify(geo));
    }
  } catch {
    // ignore storage write failure
  }

  return geo;
}

async function reverseGeocodeCoords(lat: number, lng: number): Promise<string | undefined> {
  try {
    const nominatimUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&accept-language=vi`;
    const res = await fetchWithTimeout(nominatimUrl, 3500);
    if (res.ok) {
      const data = await res.json();
      const addr = data?.address as Record<string, string> | undefined;
      if (addr) {
        const parts = [
          addr.house_number && addr.road ? `${addr.house_number} ${addr.road}` : addr.road,
          addr.suburb || addr.quarter || addr.neighbourhood || addr.village,
          addr.city_district || addr.district || addr.county,
          addr.city || addr.town || addr.state,
          addr.country,
        ].filter(Boolean);
        const formatted = clampStr(parts.join(", "), 400);
        if (formatted) return formatted;
      }
      const displayName = clampStr(data?.display_name, 400);
      if (displayName) return displayName;
    }
  } catch {
    // fallback below
  }

  try {
    const bdcUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lng)}&localityLanguage=vi`;
    const res = await fetchWithTimeout(bdcUrl, 3500);
    if (res.ok) {
      const data = await res.json();
      const parts = [
        data?.locality,
        data?.city,
        data?.principalSubdivision,
        data?.countryName,
      ].filter((v): v is string => typeof v === "string" && v.trim().length > 0);
      if (parts.length > 0) {
        return clampStr(Array.from(new Set(parts)).join(", "), 400);
      }
    }
  } catch {
    // reverse geocode unavailable
  }

  return undefined;
}

/**
 * Optionally collects high-accuracy GPS/Wi-Fi coordinates & street-level address
 * via the browser Geolocation API when user permission is granted.
 */
async function getPreciseGpsLocation(promptIfUnset: boolean): Promise<PreciseGpsSnapshot> {
  try {
    const cachedRaw = sessionStorage.getItem(GPS_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as PreciseGpsSnapshot;
      if (cached?.locationSource === "browser-gps" && typeof cached.gpsLat === "number") {
        return cached;
      }
      if (!promptIfUnset && cached?.locationSource === "ip-approx") {
        return cached;
      }
    }
  } catch {
    // ignore storage error
  }

  if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
    return { locationSource: "ip-approx" };
  }

  let shouldQuery = promptIfUnset;
  if (!shouldQuery && navigator.permissions && typeof navigator.permissions.query === "function") {
    try {
      const status = await navigator.permissions.query({ name: "geolocation" });
      shouldQuery = status.state === "granted";
    } catch {
      shouldQuery = false;
    }
  }

  if (!shouldQuery) {
    return { locationSource: "ip-approx" };
  }

  const pos = await new Promise<GeolocationPosition | null>((resolve) => {
    try {
      navigator.geolocation.getCurrentPosition(
        (position) => resolve(position),
        () => resolve(null),
        {
          enableHighAccuracy: true,
          timeout: 8000,
          maximumAge: 120000,
        }
      );
    } catch {
      resolve(null);
    }
  });

  if (!pos) {
    const fallback: PreciseGpsSnapshot = { locationSource: "ip-approx" };
    try {
      sessionStorage.setItem(GPS_CACHE_KEY, JSON.stringify(fallback));
    } catch {
      // ignore
    }
    return fallback;
  }

  const gpsLat = clampNum(Math.round(pos.coords.latitude * 1_000_000) / 1_000_000, -90, 90);
  const gpsLng = clampNum(Math.round(pos.coords.longitude * 1_000_000) / 1_000_000, -180, 180);
  const gpsAccuracyMeters = clampNum(Math.round(pos.coords.accuracy), 0, 1000000);
  const gpsAddress =
    typeof gpsLat === "number" && typeof gpsLng === "number"
      ? await reverseGeocodeCoords(gpsLat, gpsLng)
      : undefined;

  const snapshot: PreciseGpsSnapshot = {
    gpsLat,
    gpsLng,
    gpsAccuracyMeters,
    gpsAddress,
    locationSource: "browser-gps",
  };

  try {
    sessionStorage.setItem(GPS_CACHE_KEY, JSON.stringify(snapshot));
  } catch {
    // ignore
  }

  return snapshot;
}

/**
 * Updates Google Analytics Consent Mode and logs an anonymized page_view.
 * Never sends raw IP or PII to Google Analytics (per Google Analytics ToS).
 */
export async function syncFirebaseAnalytics(consent: TelemetryConsentState, path: string): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    const { isSupported, getAnalytics, logEvent, setConsent } = await import("firebase/analytics");
    const supported = await isSupported();
    if (!supported) return;

    const granted = consent === "granted";
    setConsent({
      analytics_storage: granted ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });

    if (granted) {
      const analytics = getAnalytics(getFirebaseApp());
      logEvent(analytics, "page_view", {
        page_path: path,
        page_title: document.title,
      });
    }
  } catch {
    // Analytics may be blocked by adblockers or unsupported browsers
  }
}

function shouldSkipRouteLog(path: string): boolean {
  try {
    const raw = sessionStorage.getItem(LOGGED_PATHS_KEY);
    const paths: string[] = raw ? JSON.parse(raw) : [];
    if (paths.length >= MAX_LOGS_PER_SESSION) return true;
    return paths.includes(path);
  } catch {
    return false;
  }
}

function markRouteLogged(path: string): void {
  try {
    const raw = sessionStorage.getItem(LOGGED_PATHS_KEY);
    const paths: string[] = raw ? JSON.parse(raw) : [];
    if (!paths.includes(path)) {
      paths.push(path);
      sessionStorage.setItem(LOGGED_PATHS_KEY, JSON.stringify(paths));
    }
  } catch {
    // ignore storage failure
  }
}

/**
 * Logs maximum consented visitor technical metadata + public IP to Cloud Firestore `visitorLogs`.
 * Respects Google & browser security limits: runs only after cookie consent, zero prohibited APIs.
 */
export async function logConsentedVisitor(
  path: string,
  appLang: string,
  appTheme?: string,
  options?: { promptGps?: boolean }
): Promise<void> {
  if (typeof window === "undefined") return;

  const normalizedPath = clampStr(path || window.location.pathname || "/", 500) || "/";
  if (inFlightPaths.has(normalizedPath) || shouldSkipRouteLog(normalizedPath)) return;
  inFlightPaths.add(normalizedPath);

  try {
    const nav = navigator as NavigatorWithExtras;
    const ua = clampStr(nav.userAgent, 1000) || "unknown";
    const [geo, preciseGps] = await Promise.all([
      getVisitorGeo(),
      getPreciseGpsLocation(Boolean(options?.promptGps)),
    ]);
    const params = new URLSearchParams(window.location.search);

    const screenWidth = clampNum(window.screen?.width, 0, 20000);
    const screenHeight = clampNum(window.screen?.height, 0, 20000);
    const availWidth = clampNum(window.screen?.availWidth, 0, 20000);
    const availHeight = clampNum(window.screen?.availHeight, 0, 20000);
    const viewportWidth = clampNum(window.innerWidth, 0, 20000);
    const viewportHeight = clampNum(window.innerHeight, 0, 20000);
    const pixelRatio = clampNum(window.devicePixelRatio, 0, 16);
    const colorDepth = clampNum(window.screen?.colorDepth, 0, 64);

    let timezone: string | undefined;
    try {
      timezone = clampStr(Intl.DateTimeFormat().resolvedOptions().timeZone, 100);
    } catch {
      timezone = undefined;
    }

    const rawLanguages = Array.isArray(nav.languages)
      ? nav.languages.filter((l): l is string => typeof l === "string").slice(0, 15).map((l) => l.slice(0, 32))
      : undefined;

    let osVersion: string | undefined;
    let deviceModel: string | undefined;
    let cpuArch: string | undefined;
    let bitness: string | undefined;
    let browserBrands: string | undefined;

    if (nav.userAgentData) {
      if (Array.isArray(nav.userAgentData.brands)) {
        browserBrands = clampStr(
          nav.userAgentData.brands
            .filter((b) => b?.brand && !b.brand.includes("Not"))
            .map((b) => `${b.brand} ${b.version}`.trim())
            .join(", "),
          300
        );
      }
      if (typeof nav.userAgentData.getHighEntropyValues === "function") {
        try {
          const hints = await nav.userAgentData.getHighEntropyValues([
            "platformVersion",
            "architecture",
            "model",
            "bitness",
          ]);
          osVersion = clampStr(hints.platformVersion, 64);
          deviceModel = clampStr(hints.model, 120);
          cpuArch = clampStr(hints.architecture, 40);
          bitness = clampStr(hints.bitness, 16);
        } catch {
          // High-entropy UA hints not supported or blocked
        }
      }
    }

    let storageQuotaMb: number | undefined;
    let storageUsageMb: number | undefined;
    if (nav.storage && typeof nav.storage.estimate === "function") {
      try {
        const est = await nav.storage.estimate();
        if (typeof est.quota === "number") {
          storageQuotaMb = clampNum(Math.round(est.quota / (1024 * 1024)), 0, 100000000);
        }
        if (typeof est.usage === "number") {
          storageUsageMb = clampNum(Math.round((est.usage / (1024 * 1024)) * 100) / 100, 0, 100000000);
        }
      } catch {
        // Storage estimate unavailable
      }
    }

    let batteryLevelPct: number | undefined;
    let batteryCharging: boolean | undefined;
    if (typeof nav.getBattery === "function") {
      try {
        const bat = await nav.getBattery();
        if (typeof bat?.level === "number") {
          batteryLevelPct = clampNum(Math.round(bat.level * 100), 0, 100);
        }
        if (typeof bat?.charging === "boolean") {
          batteryCharging = bat.charging;
        }
      } catch {
        // Battery API unavailable
      }
    }

    const displayCaps = getDisplayCapabilities();
    const gpuInfo = getGpuInfo();
    const timings = getNavigationTimings();
    const visitMeta = getAndUpdateVisitMeta();

    const { collection, addDoc, serverTimestamp } = await import("firebase/firestore");

    const payload: Record<string, unknown> = {
      sessionId: getOrCreateSessionId(),
      path: normalizedPath,
      ip: clampStr(geo.ip, 64) || "unavailable",
      userAgent: ua,
      consentGranted: true,
      source: "web-telemetry",
      deviceCategory: detectDeviceCategory(viewportWidth ?? window.innerWidth, ua),
      visitedAt: serverTimestamp(),
    };

    const optionalFields: Record<string, unknown> = {
      ipVersion: geo.ipVersion,
      continent: geo.continent,
      country: geo.country,
      countryCode: geo.countryCode,
      region: geo.region,
      city: geo.city,
      postalCode: geo.postalCode,
      ipTimezone: geo.ipTimezone,
      isp: geo.isp,
      ispOrg: geo.ispOrg,
      ispDomain: geo.ispDomain,
      asn: geo.asn,
      approxLat: geo.approxLat,
      approxLng: geo.approxLng,
      gpsLat: preciseGps.gpsLat,
      gpsLng: preciseGps.gpsLng,
      gpsAccuracyMeters: preciseGps.gpsAccuracyMeters,
      gpsAddress: preciseGps.gpsAddress,
      locationSource: preciseGps.locationSource,
      platform: clampStr(nav.platform || nav.userAgentData?.platform, 120),
      osVersion,
      deviceModel,
      cpuArch,
      bitness,
      browserBrands,
      gpuVendor: gpuInfo.gpuVendor,
      gpuRenderer: gpuInfo.gpuRenderer,
      osColorScheme: displayCaps.osColorScheme,
      prefersReducedMotion: displayCaps.prefersReducedMotion,
      hdrSupported: displayCaps.hdrSupported,
      colorGamut: displayCaps.colorGamut,
      hoverCapable: displayCaps.hoverCapable,
      pointerType: displayCaps.pointerType,
      displayMode: displayCaps.displayMode,
      language: clampStr(nav.language, 32),
      languages: rawLanguages,
      timezone,
      timezoneOffsetMin: clampNum(new Date().getTimezoneOffset(), -900, 900),
      screenWidth,
      screenHeight,
      availWidth,
      availHeight,
      viewportWidth,
      viewportHeight,
      pixelRatio,
      colorDepth,
      orientation: clampStr(window.screen?.orientation?.type, 40),
      hardwareConcurrency: clampNum(nav.hardwareConcurrency, 0, 512),
      deviceMemoryGb: clampNum(nav.deviceMemory, 0, 1024),
      maxTouchPoints: clampNum(nav.maxTouchPoints, 0, 64),
      isTouchDevice: typeof nav.maxTouchPoints === "number" ? nav.maxTouchPoints > 0 : undefined,
      connectionType: clampStr(nav.connection?.effectiveType, 32),
      downlinkMbps: clampNum(nav.connection?.downlink, 0, 100000),
      rttMs: clampNum(nav.connection?.rtt, 0, 60000),
      saveData: typeof nav.connection?.saveData === "boolean" ? nav.connection.saveData : undefined,
      storageQuotaMb,
      storageUsageMb,
      batteryLevelPct,
      batteryCharging,
      pdfViewerEnabled: typeof nav.pdfViewerEnabled === "boolean" ? nav.pdfViewerEnabled : undefined,
      isAutomatedBot: typeof nav.webdriver === "boolean" ? nav.webdriver : undefined,
      historyLength: clampNum(window.history?.length, 0, 10000),
      ttfbMs: timings.ttfbMs,
      pageLoadMs: timings.pageLoadMs,
      visitCount: visitMeta.visitCount,
      firstVisitedAt: visitMeta.firstVisitedAt,
      referrer: clampStr(document.referrer, 1000),
      utmSource: clampStr(params.get("utm_source"), 150),
      utmMedium: clampStr(params.get("utm_medium"), 150),
      utmCampaign: clampStr(params.get("utm_campaign"), 150),
      appLang: clampStr(appLang, 10),
      appTheme: clampStr(appTheme, 20),
      cookiesEnabled: typeof nav.cookieEnabled === "boolean" ? nav.cookieEnabled : undefined,
      doNotTrack: clampStr(nav.doNotTrack ?? "unspecified", 16),
    };

    for (const [key, val] of Object.entries(optionalFields)) {
      if (val !== undefined) {
        payload[key] = val;
      }
    }

    await addDoc(collection(getFirebaseDb(), "visitorLogs"), payload);
    markRouteLogged(normalizedPath);

    if (GSHEETS_WEBHOOK_URL) {
      const sheetPayload = {
        ...payload,
        visitedAt: new Date().toISOString(),
      };
      void fetch(GSHEETS_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(sheetPayload),
      }).catch(() => {});
    }
  } catch {
    // Silent non-blocking failure so visitor UX is never impacted
  } finally {
    inFlightPaths.delete(normalizedPath);
  }
}
