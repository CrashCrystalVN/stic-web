"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * FormPreloader:
 * Prefetches `/join` strictly after `window.load` + idle time so initial page open
 * and animations never compete with background prefetching.
 */
export function FormPreloader() {
  const rawPathname = usePathname() || "/";
  const pathname = rawPathname.replace(/\/+$/, "") || "/";
  const router = useRouter();

  useEffect(() => {
    if (pathname === "/join" || typeof window === "undefined") return;

    let timerId: ReturnType<typeof setTimeout> | null = null;
    let idleId: number | null = null;
    let loadHandler: (() => void) | null = null;

    const runPrefetch = () => {
      try {
        router.prefetch("/join");
        if (!document.querySelector("link[data-gform-dns]")) {
          const link = document.createElement("link");
          link.rel = "dns-prefetch";
          link.href = "https://docs.google.com";
          link.setAttribute("data-gform-dns", "true");
          document.head.appendChild(link);
        }
      } catch {
        // ignore prefetch errors
      }
    };

    const win = window as unknown as {
      requestIdleCallback?: (fn: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const scheduleIdle = () => {
      if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(runPrefetch, { timeout: 3000 });
      } else {
        timerId = setTimeout(runPrefetch, 1200);
      }
    };

    if (document.readyState === "complete") {
      scheduleIdle();
    } else {
      loadHandler = () => scheduleIdle();
      window.addEventListener("load", loadHandler, { once: true });
    }

    return () => {
      if (loadHandler) window.removeEventListener("load", loadHandler);
      if (timerId) clearTimeout(timerId);
      if (idleId !== null && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
    };
  }, [pathname, router]);

  return null;
}
