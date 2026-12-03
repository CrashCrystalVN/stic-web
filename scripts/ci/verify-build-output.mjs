#!/usr/bin/env node
/**
 * Gate 2: Static Export Build Artifact Auditor & Provenance Manifest Generator.
 * Verifies required routes, ensures removed routes stay absent, scans compiled
 * chunks for forbidden mock strings, validates basePath asset prefixing, and
 * writes real build metadata into <dir>/build-manifest.json.
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

function parseArgs(argv) {
  const args = { dir: "out", target: "firebase", basePath: "" };
  for (const arg of argv) {
    if (arg.startsWith("--dir=")) args.dir = arg.slice("--dir=".length);
    else if (arg.startsWith("--target=")) args.target = arg.slice("--target=".length);
    else if (arg.startsWith("--base-path=")) args.basePath = arg.slice("--base-path=".length);
  }
  return args;
}

function getGitSha() {
  if (process.env.GITHUB_SHA && /^[0-9a-f]{7,40}$/i.test(process.env.GITHUB_SHA)) {
    return process.env.GITHUB_SHA;
  }
  try {
    return execSync("git rev-parse HEAD", { encoding: "utf8" }).trim();
  } catch {
    return "unknown";
  }
}

function listFilesRecursive(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      listFilesRecursive(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

function routeExists(outDir, routeName) {
  const flatFile = path.join(outDir, `${routeName}.html`);
  const nestedFile = path.join(outDir, routeName, "index.html");
  return fs.existsSync(flatFile) || fs.existsSync(nestedFile);
}

const { dir, target, basePath } = parseArgs(process.argv.slice(2));
const outDir = path.resolve(process.cwd(), dir);

if (!fs.existsSync(outDir)) {
  console.error(`FAIL [verify:out:${target}]: Output directory '${outDir}' does not exist.`);
  process.exit(1);
}

const errors = [];

// 1. Required routes & static root files
const requiredFiles = ["index.html", "404.html", "robots.txt", "sitemap.xml"];
for (const file of requiredFiles) {
  const full = path.join(outDir, file);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    errors.push(`Missing or empty required file: ${file}`);
  }
}

const requiredRoutes = ["about", "events", "join", "member", "projects", "admin", "privacy"];
for (const route of requiredRoutes) {
  if (!routeExists(outDir, route)) {
    errors.push(`Missing required route export: /${route}`);
  }
}

// 2. Removed routes must stay absent
const forbiddenRoutes = ["lab", "clone"];
for (const route of forbiddenRoutes) {
  if (routeExists(outDir, route)) {
    errors.push(`Removed route still present in output: /${route}`);
  }
}

// 3. BasePath check in index.html (anchored to href/src attribute)
const indexHtmlPath = path.join(outDir, "index.html");
if (fs.existsSync(indexHtmlPath)) {
  const indexHtml = fs.readFileSync(indexHtmlPath, "utf8");
  const escapedBasePath = basePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const assetPrefixRegex = new RegExp(`(?:href|src)="${escapedBasePath}/_next/static/`);
  if (!assetPrefixRegex.test(indexHtml)) {
    errors.push(`index.html does not contain expected anchored asset prefix '${basePath}/_next/static/'`);
  }
  if (!/<title>[^<]+<\/title>/i.test(indexHtml)) {
    errors.push("index.html is missing a non-empty <title> tag");
  }
}

// 4. Scan compiled HTML & JS artifacts for mock/dev leakage
const allFiles = listFilesRecursive(outDir);
const FORBIDDEN_IN_BUNDLE = [
  { label: "Mock Firebase API key", regex: /AIzaSyMock[A-Za-z0-9_-]*/i },
  { label: "Mock Firebase App ID", regex: /mockappid[A-Za-z0-9_-]*/i },
  { label: "Placeholder Firebase sender ID", regex: /"123456789012"/ },
];

for (const file of allFiles) {
  const ext = path.extname(file).toLowerCase();
  if (ext !== ".js" && ext !== ".html") continue;
  const text = fs.readFileSync(file, "utf8");
  for (const rule of FORBIDDEN_IN_BUNDLE) {
    if (rule.regex.test(text)) {
      const rel = path.relative(outDir, file).replace(/\\/g, "/");
      errors.push(`Forbidden '${rule.label}' leaked into built artifact: ${rel}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`FAIL [verify:out:${target}]: ${errors.length} build artifact error(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

// 5. Write real provenance manifest
const manifest = {
  gitSha: getGitSha(),
  builtAtUtc: new Date().toISOString(),
  target,
  basePath: basePath || "/",
  fileCount: allFiles.length + 1,
};

fs.writeFileSync(
  path.join(outDir, "build-manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
  "utf8"
);

console.log(
  `PASS [verify:out:${target}]: Verified ${manifest.fileCount} files, routes OK, 0 mock leaks, wrote build-manifest.json (sha=${manifest.gitSha.slice(0, 7)}).`
);
