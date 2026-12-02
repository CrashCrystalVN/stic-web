#!/usr/bin/env node
/**
 * Gate 1B: Strict Production Environment Validation.
 * Loads local `.env` without overriding CI-provided env vars and rejects
 * missing, malformed, or placeholder Firebase configuration values.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const envPath = path.join(ROOT, ".env");

function loadDotEnvIfPresent(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined || process.env[key] === "") {
      process.env[key] = value;
    }
  }
}

loadDotEnvIfPresent(envPath);

const PLACEHOLDER_REGEX = /mock|fake|dummy|placeholder|changeme|example|123456789012/i;

const REQUIRED_CHECKS = [
  {
    key: "NEXT_PUBLIC_FIREBASE_API_KEY",
    validate: (v) => /^AIza[0-9A-Za-z_-]{30,}$/.test(v),
    hint: "Must be a real Firebase Web API key starting with 'AIza' (length >= 34).",
  },
  {
    key: "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
    validate: (v) => /^[a-z0-9.-]+\.(firebaseapp\.com|web\.app)$/.test(v),
    hint: "Must be a valid Firebase authDomain (*.firebaseapp.com or *.web.app).",
  },
  {
    key: "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
    validate: (v) => v === "stic-a2244",
    hint: "Must match the production Firebase project ID 'stic-a2244'.",
  },
  {
    key: "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
    validate: (v) => /^stic-a2244\.(appspot\.com|firebasestorage\.app)$/.test(v),
    hint: "Must be a valid storage bucket for stic-a2244.",
  },
  {
    key: "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
    validate: (v) => /^\d{6,20}$/.test(v) && v !== "123456789012",
    hint: "Must be a numeric Firebase sender ID (not 123456789012).",
  },
  {
    key: "NEXT_PUBLIC_FIREBASE_APP_ID",
    validate: (v) => /^1:\d+:web:[0-9a-f]+$/i.test(v),
    hint: "Must match Firebase web appId format '1:<senderId>:web:<hex>'.",
  },
  {
    key: "NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID",
    validate: (v) => /^G-[A-Z0-9]{6,}$/.test(v),
    hint: "Must match GA4 measurement ID format 'G-XXXXXXXXXX'.",
  },
];

const errors = [];

for (const check of REQUIRED_CHECKS) {
  const val = (process.env[check.key] || "").trim();
  if (!val) {
    errors.push(`${check.key}: MISSING (${check.hint})`);
    continue;
  }
  if (PLACEHOLDER_REGEX.test(val)) {
    errors.push(`${check.key}: PLACEHOLDER/MOCK VALUE REJECTED`);
    continue;
  }
  if (!check.validate(val)) {
    errors.push(`${check.key}: INVALID FORMAT (${check.hint})`);
  }
}

if (errors.length > 0) {
  console.error(`FAIL [verify:env]: ${errors.length} environment configuration error(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`PASS [verify:env]: All ${REQUIRED_CHECKS.length} required NEXT_PUBLIC_FIREBASE_* variables are present and valid.`);
