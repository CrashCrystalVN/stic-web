"use client";

import { useEffect } from "react";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    let timerId: ReturnType<typeof setTimeout> | null = null;
    let idleId: number | null = null;
    let loadHandler: (() => void) | null = null;

    const registerSW = () => {
      navigator.serviceWorker
        .register(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/sw.js`)
        .then((registration) => {
          registration.onupdatefound = () => {
            const installingWorker = registration.installing;
            if (!installingWorker) return;
            installingWorker.onstatechange = () => {
              if (installingWorker.state === "installed" && navigator.serviceWorker.controller) {
                installingWorker.postMessage({ type: "SKIP_WAITING" });
              }
            };
          };
        })
        .catch(() => {});
    };

    const win = window as unknown as {
      requestIdleCallback?: (fn: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const scheduleSW = () => {
      if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(registerSW, { timeout: 3500 });
      } else {
        timerId = setTimeout(registerSW, 1500);
      }
    };

    if (document.readyState === "complete") {
      scheduleSW();
    } else {
      loadHandler = () => scheduleSW();
      window.addEventListener("load", loadHandler, { once: true });
    }

    return () => {
      if (loadHandler) window.removeEventListener("load", loadHandler);
      if (timerId) clearTimeout(timerId);
      if (idleId !== null && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
    };
  }, []);

  return null;
}
