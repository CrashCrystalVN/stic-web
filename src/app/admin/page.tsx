"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  GoogleAuthProvider,
  User,
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from "firebase/auth";
import {
  Timestamp,
  collection,
  getDocs,
  limit,
  orderBy,
  query,
} from "firebase/firestore";
import {
  Check,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Globe,
  Laptop,
  LogIn,
  LogOut,
  MapPin,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Users,
  X,
} from "lucide-react";
import { getFirebaseAuth, getFirebaseDb } from "@/lib/firebase";

type CollectionTab = "visitorLogs" | "registrations";
type QuickFilter = "all" | "withIp" | "mobile" | "desktop" | "bot";
type JsonDoc = Record<string, unknown> & { id: string };

const VISITOR_PRIORITY_COLUMNS = [
  "visitedAt",
  "ip",
  "ipVersion",
  "country",
  "region",
  "city",
  "postalCode",
  "locationSource",
  "gpsAddress",
  "gpsLat",
  "gpsLng",
  "gpsAccuracyMeters",
  "isp",
  "asn",
  "approxLat",
  "approxLng",
  "deviceCategory",
  "platform",
  "osVersion",
  "deviceModel",
  "browserBrands",
  "cpuArch",
  "bitness",
  "hardwareConcurrency",
  "deviceMemoryGb",
  "gpuVendor",
  "gpuRenderer",
  "screenWidth",
  "screenHeight",
  "viewportWidth",
  "viewportHeight",
  "pixelRatio",
  "colorGamut",
  "hdrSupported",
  "isTouchDevice",
  "connectionType",
  "downlinkMbps",
  "rttMs",
  "batteryLevelPct",
  "batteryCharging",
  "language",
  "timezone",
  "path",
  "referrer",
  "utmSource",
  "visitCount",
  "pageLoadMs",
  "ttfbMs",
  "isAutomatedBot",
  "sessionId",
  "userAgent",
];

const REGISTRATION_PRIORITY_COLUMNS = [
  "createdAt",
  "fullName",
  "grade",
  "email",
  "phone",
  "status",
  "interests",
  "commitment",
  "reason",
  "ideaExecution",
  "facebook",
  "pastClubExperience",
  "pastStemExperience",
  "projectDescription",
  "id",
];

/** Recursively converts Firestore Timestamp and nested objects into JSON-safe values. */
function serializeValue(value: unknown): unknown {
  if (value === null || value === undefined) return value;
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (
    typeof value === "object" &&
    "toDate" in value &&
    typeof (value as { toDate?: unknown }).toDate === "function"
  ) {
    try {
      return (value as { toDate: () => Date }).toDate().toISOString();
    } catch {
      return String(value);
    }
  }
  if (Array.isArray(value)) return value.map(serializeValue);
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = serializeValue(v);
    }
    return out;
  }
  return value;
}

function asString(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) return value.map(asString).join(", ");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function formatLocalTime(isoOrUnknown: unknown): string {
  const raw = asString(isoOrUnknown);
  if (!raw) return "—";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw;
  return d.toLocaleString("vi-VN", {
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function escapeCsvCell(value: unknown): string {
  const raw = asString(value);
  const trimmedStart = raw.replace(/^[\s]+/, "");
  const safeText =
    trimmedStart.length > 0 && /^[=+\-@\t\r]/.test(trimmedStart)
      ? `'${raw}`
      : raw;
  if (/[",\r\n]/.test(safeText)) {
    return `"${safeText.replace(/"/g, '""')}"`;
  }
  return safeText;
}

function buildCsv(rows: JsonDoc[], priorityColumns: string[]): string {
  if (rows.length === 0) return "";
  const keySet = new Set<string>();
  rows.forEach((row) => {
    Object.keys(row).forEach((key) => keySet.add(key));
  });

  const orderedHeaders: string[] = [];
  priorityColumns.forEach((col) => {
    if (keySet.has(col)) {
      orderedHeaders.push(col);
      keySet.delete(col);
    }
  });
  Array.from(keySet)
    .sort()
    .forEach((col) => orderedHeaders.push(col));

  const lines = [
    orderedHeaders.map(escapeCsvCell).join(","),
    ...rows.map((row) =>
      orderedHeaders.map((header) => escapeCsvCell(row[header])).join(",")
    ),
  ];
  return `\uFEFF${lines.join("\r\n")}`;
}

function triggerDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function mapAuthError(err: unknown): string {
  const code =
    typeof err === "object" && err !== null && "code" in err
      ? String((err as { code?: unknown }).code)
      : "";
  const suffix = code ? ` [${code}]` : "";
  if (code === "auth/popup-closed-by-user") {
    return `Bạn đã đóng cửa sổ đăng nhập Google trước khi hoàn tất.${suffix}`;
  }
  if (code === "auth/popup-blocked") {
    return `Trình duyệt đang chặn popup đăng nhập. Hãy thử nút đăng nhập chuyển trang bên dưới.${suffix}`;
  }
  if (code === "auth/unauthorized-domain") {
    return `Tên miền hiện tại chưa được cấp phép OAuth trong Firebase Console.${suffix}`;
  }
  if (code === "auth/operation-not-allowed") {
    return `Google Sign-In chưa được bật trong Firebase Authentication.${suffix}`;
  }
  return `${err instanceof Error ? err.message : "Đăng nhập Google thất bại."}${suffix}`;
}

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<CollectionTab>("visitorLogs");
  const [fetchLimit, setFetchLimit] = useState<number>(200);
  const [rows, setRows] = useState<JsonDoc[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [quickFilter, setQuickFilter] = useState<QuickFilter>("all");
  const [selectedDoc, setSelectedDoc] = useState<JsonDoc | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    const auth = getFirebaseAuth();
    void getRedirectResult(auth).catch((err) => {
      setAuthError(mapAuthError(err));
    });
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const loadCollection = useCallback(async () => {
    if (!user) return;
    const reqId = ++requestIdRef.current;
    setLoading(true);
    setFetchError(null);
    setSelectedDoc(null);

    const orderField = activeTab === "visitorLogs" ? "visitedAt" : "createdAt";

    try {
      const db = getFirebaseDb();
      const q = query(
        collection(db, activeTab),
        orderBy(orderField, "desc"),
        limit(fetchLimit)
      );
      const snap = await getDocs(q);
      if (reqId !== requestIdRef.current) return;
      const normalized: JsonDoc[] = snap.docs.map((docSnap) => {
        const data = serializeValue(docSnap.data()) as Record<string, unknown>;
        return { ...data, id: docSnap.id };
      });
      setRows(normalized);
    } catch (err) {
      if (reqId !== requestIdRef.current) return;
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: unknown }).code)
          : "";
      if (code === "permission-denied") {
        setFetchError(
          `Tài khoản ${user.email || "(không rõ email)"} chưa được cấp quyền Admin trong Firestore Rules.`
        );
      } else {
        setFetchError(
          err instanceof Error
            ? err.message
            : "Không thể tải dữ liệu từ Firestore."
        );
      }
      setRows([]);
    } finally {
      if (reqId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [activeTab, fetchLimit, user]);

  useEffect(() => {
    if (authReady && user) {
      void loadCollection();
    } else if (authReady && !user) {
      setRows([]);
      setFetchError(null);
    }
  }, [authReady, loadCollection, user]);

  const createGoogleProvider = () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    return provider;
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    const auth = getFirebaseAuth();
    const provider = createGoogleProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: unknown }).code)
          : "";
      if (
        code === "auth/popup-blocked" ||
        code === "auth/operation-not-supported-in-this-environment"
      ) {
        try {
          await signInWithRedirect(auth, provider);
          return;
        } catch (redirectErr) {
          setAuthError(mapAuthError(redirectErr));
          return;
        }
      }
      setAuthError(mapAuthError(err));
    }
  };

  const handleGoogleRedirectSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithRedirect(getFirebaseAuth(), createGoogleProvider());
    } catch (err) {
      setAuthError(mapAuthError(err));
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    setFetchError(null);
    setSelectedDoc(null);
    await signOut(getFirebaseAuth());
  };

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((row) => {
      if (activeTab === "visitorLogs") {
        if (quickFilter === "withIp" && !asString(row.ip)) return false;
        if (quickFilter === "mobile" && row.deviceCategory !== "mobile") {
          return false;
        }
        if (quickFilter === "desktop" && row.deviceCategory !== "desktop") {
          return false;
        }
        if (quickFilter === "bot" && row.isAutomatedBot !== true) return false;
      }
      if (!q) return true;
      return JSON.stringify(row).toLowerCase().includes(q);
    });
  }, [activeTab, quickFilter, rows, searchQuery]);

  const stats = useMemo(() => {
    if (activeTab !== "visitorLogs") {
      return {
        total: rows.length,
        uniqueIps: 0,
        countries: 0,
        bots: 0,
      };
    }
    const ips = new Set<string>();
    const countries = new Set<string>();
    let bots = 0;
    rows.forEach((row) => {
      const ip = asString(row.ip);
      const country = asString(row.country);
      if (ip) ips.add(ip);
      if (country) countries.add(country);
      if (row.isAutomatedBot === true) bots += 1;
    });
    return {
      total: rows.length,
      uniqueIps: ips.size,
      countries: countries.size,
      bots,
    };
  }, [activeTab, rows]);

  const dateStamp = new Date().toISOString().slice(0, 10);

  const handleDownloadJson = () => {
    const json = JSON.stringify(filteredRows, null, 2);
    triggerDownload(
      json,
      `stic-${activeTab}-${dateStamp}.json`,
      "application/json;charset=utf-8"
    );
  };

  const handleDownloadCsv = () => {
    const priority =
      activeTab === "visitorLogs"
        ? VISITOR_PRIORITY_COLUMNS
        : REGISTRATION_PRIORITY_COLUMNS;
    const csv = buildCsv(filteredRows, priority);
    triggerDownload(
      csv,
      `stic-${activeTab}-${dateStamp}.csv`,
      "text/csv;charset=utf-8"
    );
  };

  const handleCopyJson = async (payload: unknown, key: string) => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 mb-3">
            <Database className="w-3.5 h-3.5" />
            STIC Internal Data Console
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Quản lý Visitor Telemetry &amp; Xuất JSON
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Đọc dữ liệu trực tiếp từ Firestore (<code className="text-xs px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">visitorLogs</code> /{" "}
            <code className="text-xs px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800">registrations</code>) và tải xuống dạng JSON hoặc CSV.
          </p>
        </div>

        {user && (
          <div className="flex items-center gap-3 self-start md:self-auto bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <div className="text-xs">
              <div className="font-semibold text-slate-900 dark:text-white">
                {user.displayName || "Admin"}
              </div>
              <div className="text-slate-500 dark:text-slate-400">
                {user.email}
              </div>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="ml-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Đăng xuất
            </button>
          </div>
        )}
      </div>

      {/* Loading Auth State */}
      {!authReady && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-12 text-center text-sm text-slate-500">
          Đang kiểm tra trạng thái đăng nhập...
        </div>
      )}

      {/* Login Card */}
      {authReady && !user && (
        <div className="max-w-lg mx-auto mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/85 p-8 shadow-xl text-center">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Đăng nhập quyền Quản trị viên
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            Dữ liệu IP và thông tin thiết bị được bảo vệ bởi Firestore Security Rules. Vui lòng đăng nhập bằng tài khoản Google Admin (
            <span className="font-medium text-slate-800 dark:text-slate-200">
              crashcrystalvn@gmail.com
            </span>{" "}
            hoặc{" "}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              clbstic@gmail.com
            </span>
            ).
          </p>

          {authError && (
            <div className="mb-5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs p-3 text-left">
              {authError}
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition-colors"
          >
            <LogIn className="w-4 h-4" />
            Đăng nhập với Google
          </button>

          <button
            type="button"
            onClick={handleGoogleRedirectSignIn}
            className="w-full mt-2.5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium text-xs transition-colors"
          >
            Hoặc đăng nhập chuyển trang (nếu bị chặn popup)
          </button>
        </div>
      )}

      {/* Authenticated Dashboard */}
      {authReady && user && (
        <div className="space-y-6">
          {/* Permission / Fetch Error */}
          {fetchError && (
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div className="text-sm text-rose-700 dark:text-rose-300">
                  <div className="font-semibold">Không có quyền truy cập dữ liệu</div>
                  <div className="mt-0.5 text-xs opacity-90">{fetchError}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="shrink-0 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white transition-colors"
              >
                Đổi tài khoản Google
              </button>
            </div>
          )}

          {/* Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/85 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
            {/* Collection Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("visitorLogs")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors inline-flex items-center gap-2 ${
                  activeTab === "visitorLogs"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                Visitor Logs (IP &amp; Thiết bị)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("registrations")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors inline-flex items-center gap-2 ${
                  activeTab === "registrations"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                Đơn Tuyển GEN 1.0
              </button>

              <select
                value={fetchLimit}
                onChange={(e) => setFetchLimit(Number(e.target.value))}
                aria-label="Giới hạn số dòng tải"
                className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
              >
                <option value={100}>100 mới nhất</option>
                <option value={200}>200 mới nhất</option>
                <option value={500}>500 mới nhất</option>
                <option value={2000}>2000 mới nhất</option>
              </select>

              <button
                type="button"
                onClick={() => void loadCollection()}
                disabled={loading}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
                />
                Làm mới
              </button>
            </div>

            {/* Export Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadJson}
                disabled={filteredRows.length === 0}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white inline-flex items-center gap-1.5 disabled:opacity-40 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Tải .JSON ({filteredRows.length})
              </button>
              <button
                type="button"
                onClick={() => void handleCopyJson(filteredRows, "all")}
                disabled={filteredRows.length === 0}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 inline-flex items-center gap-1.5 disabled:opacity-40 transition-colors"
              >
                {copiedKey === "all" ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === "all" ? "Đã copy JSON" : "Copy JSON"}
              </button>
              <button
                type="button"
                onClick={handleDownloadCsv}
                disabled={filteredRows.length === 0}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white inline-flex items-center gap-1.5 disabled:opacity-40 transition-colors"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                Tải .CSV (Google Sheet)
              </button>
            </div>
          </div>

          {/* Stats Cards for VisitorLogs */}
          {activeTab === "visitorLogs" && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 p-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Tổng lượt đã tải
                </div>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {stats.total}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 p-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Số IP duy nhất
                </div>
                <div className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 mt-1">
                  {stats.uniqueIps}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 p-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Số quốc gia
                </div>
                <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                  {stats.countries}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 p-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Phát hiện Bot (WebDriver)
                </div>
                <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">
                  {stats.bots}
                </div>
              </div>
            </div>
          )}

          {/* Search & Quick Filters */}
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeTab === "visitorLogs"
                    ? "Tìm theo IP, thành phố, nhà mạng ISP, GPU, route..."
                    : "Tìm theo họ tên, email, số điện thoại, trường..."
                }
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {activeTab === "visitorLogs" && (
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ["all", "Tất cả"],
                    ["withIp", "Có IP"],
                    ["desktop", "Desktop"],
                    ["mobile", "Mobile"],
                    ["bot", "Bot"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setQuickFilter(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      quickFilter === key
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Data Table */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              {activeTab === "visitorLogs" ? (
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/60 text-slate-500 dark:text-slate-400">
                      <th className="py-3 px-4 font-semibold">Thời gian</th>
                      <th className="py-3 px-4 font-semibold">IP &amp; Nhà mạng</th>
                      <th className="py-3 px-4 font-semibold">Vị trí</th>
                      <th className="py-3 px-4 font-semibold">Thiết bị / OS / GPU</th>
                      <th className="py-3 px-4 font-semibold">Route &amp; Phiên</th>
                      <th className="py-3 px-4 font-semibold text-right">JSON</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                    {loading && (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-slate-500">
                          Đang tải dữ liệu từ Firestore...
                        </td>
                      </tr>
                    )}
                    {!loading && filteredRows.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-slate-500">
                          Chưa có bản ghi nào khớp bộ lọc.
                        </td>
                      </tr>
                    )}
                    {!loading &&
                      filteredRows.map((row) => (
                        <tr
                          key={row.id}
                          className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                        >
                          <td className="py-3 px-4 whitespace-nowrap text-slate-700 dark:text-slate-300">
                            <div>{formatLocalTime(row.visitedAt)}</div>
                            <div className="text-[11px] text-slate-400">
                              {asString(row.timezone)}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-mono font-semibold text-slate-900 dark:text-white">
                              {asString(row.ip) || "—"}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[200px]">
                              {asString(row.isp) || asString(row.asn) || "—"}
                            </div>
                          </td>
                          <td className="py-3 px-4 max-w-[260px]">
                            {typeof row.gpsLat === "number" &&
                            typeof row.gpsLng === "number" ? (
                              <div className="space-y-0.5">
                                <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                                  <MapPin className="w-3 h-3" />
                                  GPS
                                  {typeof row.gpsAccuracyMeters === "number"
                                    ? ` ±${row.gpsAccuracyMeters}m`
                                    : ""}
                                </div>
                                <div className="text-slate-800 dark:text-slate-200 font-medium line-clamp-2">
                                  {asString(row.gpsAddress) ||
                                    [asString(row.city), asString(row.country)]
                                      .filter(Boolean)
                                      .join(", ") ||
                                    `${row.gpsLat}, ${row.gpsLng}`}
                                </div>
                                <a
                                  href={`https://www.google.com/maps?q=${row.gpsLat},${row.gpsLng}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
                                >
                                  <span>
                                    {row.gpsLat}, {row.gpsLng}
                                  </span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            ) : (
                              <div className="space-y-0.5">
                                <div className="text-slate-800 dark:text-slate-200 font-medium">
                                  {[
                                    asString(row.city),
                                    asString(row.region),
                                    asString(row.country),
                                  ]
                                    .filter(Boolean)
                                    .join(", ") || "—"}
                                </div>
                                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                                  {asString(row.postalCode) && (
                                    <span>ZIP {asString(row.postalCode)}</span>
                                  )}
                                  {typeof row.approxLat === "number" &&
                                    typeof row.approxLng === "number" && (
                                      <a
                                        href={`https://www.google.com/maps?q=${row.approxLat},${row.approxLng}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline"
                                      >
                                        <span>Bản đồ IP (~)</span>
                                        <ExternalLink className="w-3 h-3" />
                                      </a>
                                    )}
                                </div>
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <div className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                              {row.deviceCategory === "mobile" ? (
                                <Smartphone className="w-3.5 h-3.5 text-blue-500" />
                              ) : (
                                <Laptop className="w-3.5 h-3.5 text-indigo-500" />
                              )}
                              <span>
                                {asString(row.platform) || asString(row.deviceCategory) || "—"}{" "}
                                {asString(row.osVersion)}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[240px]">
                              {asString(row.gpuRenderer) ||
                                `${asString(row.screenWidth)}x${asString(row.screenHeight)}`}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-mono text-blue-600 dark:text-blue-400">
                              {asString(row.path) || "/"}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              Lần {asString(row.visitCount) || "1"} ·{" "}
                              {asString(row.connectionType) || "net"}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedDoc(row)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white dark:bg-slate-800 dark:hover:bg-blue-600 text-slate-700 dark:text-slate-200 font-medium transition-colors"
                            >
                              <Code2 className="w-3.5 h-3.5" />
                              Xem JSON
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/60 text-slate-500 dark:text-slate-400">
                      <th className="py-3 px-4 font-semibold">Ngày nộp</th>
                      <th className="py-3 px-4 font-semibold">Họ &amp; tên</th>
                      <th className="py-3 px-4 font-semibold">Lớp / Trường</th>
                      <th className="py-3 px-4 font-semibold">Liên hệ</th>
                      <th className="py-3 px-4 font-semibold">Trạng thái</th>
                      <th className="py-3 px-4 font-semibold text-right">JSON</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                    {loading && (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-slate-500">
                          Đang tải đơn đăng ký từ Firestore...
                        </td>
                      </tr>
                    )}
                    {!loading && filteredRows.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-slate-500">
                          Chưa có đơn đăng ký nào.
                        </td>
                      </tr>
                    )}
                    {!loading &&
                      filteredRows.map((row) => (
                        <tr
                          key={row.id}
                          className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                        >
                          <td className="py-3 px-4 whitespace-nowrap text-slate-600 dark:text-slate-300">
                            {formatLocalTime(row.createdAt)}
                          </td>
                          <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                            {asString(row.fullName) || "—"}
                          </td>
                          <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                            {asString(row.grade) || "—"}
                          </td>
                          <td className="py-3 px-4">
                            <div>{asString(row.email)}</div>
                            <div className="text-[11px] text-slate-400">
                              {asString(row.phone)}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400">
                              {asString(row.status) || "PENDING"}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedDoc(row)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white dark:bg-slate-800 dark:hover:bg-blue-600 text-slate-700 dark:text-slate-200 font-medium transition-colors"
                            >
                              <Code2 className="w-3.5 h-3.5" />
                              Xem JSON
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Single-Record Full JSON Modal */}
      {selectedDoc && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[85vh] flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  Chi tiết JSON ({selectedDoc.id})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyJson(selectedDoc, selectedDoc.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                >
                  {copiedKey === selectedDoc.id ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedKey === selectedDoc.id ? "Đã copy" : "Copy JSON"}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDoc(null)}
                  aria-label="Đóng"
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <pre className="p-5 overflow-auto text-xs font-mono text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 leading-relaxed">
              {JSON.stringify(selectedDoc, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
