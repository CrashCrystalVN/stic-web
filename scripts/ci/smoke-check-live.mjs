#!/usr/bin/env node
/**
 * Gate 4: Objective Post-Deploy Live Smoke Check.
 * Verifies real HTTP responses, CSP headers, removed-route 404s, and exact
 * build-manifest.json gitSha parity on Firebase Hosting and/or GitHub Pages.
 */
import fs from "node:fs";
import { execSync } from "node:child_process";

const TARGETS = {
  firebase: {
    name: "Firebase Hosting",
    baseUrl: "https://stic.web.app",
    checkCsp: true,
    trailingSlash: false,
  },
  "gh-pages": {
    name: "GitHub Pages",
    baseUrl: "https://crashcrystalvn.github.io/stic-web",
    checkCsp: false,
    trailingSlash: true,
  },
};

function parseArgs(argv) {
  let expectedSha = process.env.GITHUB_SHA || "";
  let targets = ["firebase", "gh-pages"];
  let wait = false;

  for (const arg of argv) {
    if (arg.startsWith("--expected-sha=")) {
      expectedSha = arg.slice("--expected-sha=".length);
    } else if (arg.startsWith("--targets=")) {
      targets = arg
        .slice("--targets=".length)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (arg === "--wait") {
      wait = true;
    }
  }

  if (!expectedSha) {
    try {
      expectedSha = execSync("git rev-parse HEAD", { encoding: "utf8" }).trim();
    } catch {
      expectedSha = "";
    }
  }

  return { expectedSha, targets, wait };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchTimed(url) {
  const started = performance.now();
  const res = await fetch(url, {
    redirect: "follow",
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
    headers: { "User-Agent": "STIC-Objective-SmokeCheck/1.0" },
  });
  const text = await res.text();
  const latencyMs = Math.round(performance.now() - started);
  return { status: res.status, headers: res.headers, text, latencyMs };
}

async function verifyManifest(targetCfg, expectedSha, wait) {
  const maxAttempts = wait ? 12 : 1;
  const manifestUrl = `${targetCfg.baseUrl}/build-manifest.json?ts=${Date.now()}`;
  let lastError = "manifest check did not run";

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetchTimed(`${manifestUrl}&a=${attempt}`);
      if (res.status === 200) {
        const parsed = JSON.parse(res.text);
        if (!expectedSha || parsed.gitSha === expectedSha) {
          return {
            ok: true,
            status: res.status,
            latencyMs: res.latencyMs,
            sha: parsed.gitSha,
            detail: `SHA ${String(parsed.gitSha || "").slice(0, 7)} matched`,
          };
        }
        lastError = `Expected SHA ${expectedSha.slice(0, 7)}, live returned ${String(parsed.gitSha || "missing").slice(0, 7)}`;
      } else {
        lastError = `HTTP ${res.status}`;
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }

    if (attempt < maxAttempts) {
      console.log(`Waiting for ${targetCfg.name} propagation (attempt ${attempt}/${maxAttempts}: ${lastError})...`);
      await sleep(10000);
    }
  }

  return { ok: false, status: 0, latencyMs: 0, sha: "mismatch", detail: lastError };
}

async function run() {
  const { expectedSha, targets, wait } = parseArgs(process.argv.slice(2));
  const summaryRows = [];
  let failed = 0;

  for (const key of targets) {
    const cfg = TARGETS[key];
    if (!cfg) {
      console.error(`Unknown target '${key}'. Valid targets: firebase, gh-pages`);
      process.exit(1);
    }

    // 1. Manifest SHA parity check
    const manifestResult = await verifyManifest(cfg, expectedSha, wait);
    summaryRows.push({
      target: cfg.name,
      check: "GET /build-manifest.json",
      status: manifestResult.status || "ERR",
      latencyMs: manifestResult.latencyMs,
      result: manifestResult.ok ? `PASS (${manifestResult.detail})` : `FAIL (${manifestResult.detail})`,
    });
    if (!manifestResult.ok) failed += 1;

    // 2. Active routes must return HTTP 200
    const activeRoutes = ["/", "/join", "/member", "/admin", "/privacy"];
    for (const route of activeRoutes) {
      const suffix = route !== "/" && cfg.trailingSlash ? `${route}/` : route;
      const url = `${cfg.baseUrl}${suffix}`;
      try {
        const res = await fetchTimed(url);
        const ok = res.status === 200;
        summaryRows.push({
          target: cfg.name,
          check: `GET ${route}`,
          status: res.status,
          latencyMs: res.latencyMs,
          result: ok ? "PASS" : `FAIL (expected 200)`,
        });
        if (!ok) failed += 1;

        if (cfg.checkCsp && route === "/") {
          const csp = res.headers.get("content-security-policy") || "";
          const cspOk = csp.includes("https://*.firebaseapp.com");
          summaryRows.push({
            target: cfg.name,
            check: "Header Content-Security-Policy",
            status: res.status,
            latencyMs: 0,
            result: cspOk ? "PASS (firebaseapp frame-src present)" : "FAIL (missing https://*.firebaseapp.com)",
          });
          if (!cspOk) failed += 1;
        }
      } catch (err) {
        failed += 1;
        summaryRows.push({
          target: cfg.name,
          check: `GET ${route}`,
          status: "ERR",
          latencyMs: 0,
          result: `FAIL (${err instanceof Error ? err.message : String(err)})`,
        });
      }
    }

    // 3. Removed routes must return HTTP 404
    for (const removed of ["/lab", "/clone"]) {
      const url = `${cfg.baseUrl}${removed}`;
      try {
        const res = await fetchTimed(url);
        const ok = res.status === 404;
        summaryRows.push({
          target: cfg.name,
          check: `GET ${removed} (removed)`,
          status: res.status,
          latencyMs: res.latencyMs,
          result: ok ? "PASS (404)" : `FAIL (expected 404)`,
        });
        if (!ok) failed += 1;
      } catch (err) {
        failed += 1;
        summaryRows.push({
          target: cfg.name,
          check: `GET ${removed} (removed)`,
          status: "ERR",
          latencyMs: 0,
          result: `FAIL (${err instanceof Error ? err.message : String(err)})`,
        });
      }
    }
  }

  const lines = [
    "### Objective Live Smoke Check Results",
    "",
    "| Target | Check | HTTP | Latency (ms) | Result |",
    "| :--- | :--- | :---: | :---: | :--- |",
    ...summaryRows.map(
      (r) => `| ${r.target} | \`${r.check}\` | ${r.status} | ${r.latencyMs} | ${r.result} |`
    ),
    "",
  ];
  const markdown = lines.join("\n");
  console.log(markdown);

  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${markdown}\n`, "utf8");
  }

  if (failed > 0) {
    console.error(`FAIL [smoke:live]: ${failed} live check(s) failed.`);
    process.exit(1);
  }

  console.log(`PASS [smoke:live]: All ${summaryRows.length} live checks passed.`);
}

void run();
