#!/usr/bin/env node
/**
 * Gate 1A: Source Integrity Audit — forbids mock Firebase credentials,
 * hardcoded synthetic test rows, and fake-green workflow skip patterns.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SCAN_TARGETS = ["src", "scripts", ".github/workflows", "firestore.rules", "firebase.json"];
const EXCLUDED_FILES = new Set([
  "scripts/ci/verify-no-fake-data.mjs",
  "scripts/ci/verify-env.mjs",
  "scripts/ci/verify-build-output.mjs",
]);

const FORBIDDEN_PATTERNS = [
  { label: "Mock Firebase API key", regex: /AIzaSyMock[A-Za-z0-9_-]*/i },
  { label: "Mock Firebase App ID", regex: /mockappid[A-Za-z0-9_-]*/i },
  { label: "Placeholder Firebase sender ID", regex: /\b123456789012\b/ },
  { label: "Hardcoded synthetic test row ID", regex: /\bTEST-00[1-9]\b/ },
  {
    label: "Fake-green CI skip pattern (enabled=false)",
    regex: /enabled=false.*GITHUB_OUTPUT|Skipping Firebase CD deploy/i,
  },
];

const TEXT_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".json",
  ".yml",
  ".yaml",
  ".py",
  ".rules",
]);

function walk(targetPath, out = []) {
  const full = path.resolve(ROOT, targetPath);
  if (!fs.existsSync(full)) return out;
  const stat = fs.statSync(full);
  if (stat.isFile()) {
    out.push(full);
    return out;
  }
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === "out" || entry.name === "__pycache__") {
      continue;
    }
    walk(path.join(full, entry.name), out);
  }
  return out;
}

const files = SCAN_TARGETS.flatMap((target) => walk(target));
const violations = [];

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  if (EXCLUDED_FILES.has(rel)) continue;
  const ext = path.extname(file).toLowerCase();
  if (!TEXT_EXTENSIONS.has(ext)) continue;

  const content = fs.readFileSync(file, "utf8");
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.regex.test(line)) {
        violations.push({
          file: rel,
          line: idx + 1,
          label: rule.label,
          snippet: line.trim().slice(0, 120),
        });
      }
    }
  });
}

if (violations.length > 0) {
  console.error(`FAIL [verify:no-fake]: Found ${violations.length} forbidden mock/fake pattern(s):`);
  for (const v of violations) {
    console.error(`  - ${v.file}:${v.line} [${v.label}] -> ${v.snippet}`);
  }
  process.exit(1);
}

console.log(`PASS [verify:no-fake]: Scanned ${files.length} files, 0 forbidden mock/fake patterns found.`);
