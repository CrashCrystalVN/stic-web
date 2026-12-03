#!/usr/bin/env node
/**
 * Gate 1C: Firestore Security Rules & Data Connect Invariant Check.
 * Extracts exact `{ ... }` blocks by brace depth (preventing cross-block
 * regex false-negatives) and verifies Data Connect does not expose PII publicly.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const rulesPath = path.resolve(ROOT, "firestore.rules");
if (!fs.existsSync(rulesPath)) {
  console.error("FAIL [verify:rules]: firestore.rules not found.");
  process.exit(1);
}

const rawRules = fs.readFileSync(rulesPath, "utf8");
const strippedRules = rawRules
  .split(/\r?\n/)
  .map((line) => line.replace(/\/\/.*$/, ""))
  .join("\n");

function extractBlock(source, headerRegex) {
  const match = headerRegex.exec(source);
  if (!match) return null;
  const openIdx = match.index + match[0].length - 1;
  if (source[openIdx] !== "{") return null;

  let depth = 0;
  for (let i = openIdx; i < source.length; i++) {
    if (source[i] === "{") depth += 1;
    else if (source[i] === "}") {
      depth -= 1;
      if (depth === 0) {
        return source.slice(openIdx + 1, i);
      }
    }
  }
  return null;
}

const failures = [];

if (!/rules_version\s*=\s*'2'/.test(strippedRules)) {
  failures.push("Missing required invariant: rules_version = '2'");
}

const isAdminBlock = extractBlock(strippedRules, /function\s+isAdmin\s*\(\s*\)\s*\{/);
if (!isAdminBlock || !/email_verified',\s*false\)\s*==\s*true/.test(isAdminBlock)) {
  failures.push("isAdmin() must require email_verified == true");
}

const regBlock = extractBlock(strippedRules, /match\s+\/registrations\/\{registrationId\}\s*\{/);
if (!regBlock) {
  failures.push("Missing match /registrations/{registrationId} block");
} else {
  const hasCombined = /allow\s+read,\s*delete:\s*if\s+isAdmin\(\);/.test(regBlock);
  const hasSeparateRead = /allow\s+read:\s*if\s+isAdmin\(\);/.test(regBlock);
  const hasSeparateDelete = /allow\s+delete:\s*if\s+isAdmin\(\);/.test(regBlock);
  if (!hasCombined && !(hasSeparateRead && hasSeparateDelete)) {
    failures.push("registrations block must restrict read and delete to isAdmin()");
  }
  if (/allow\s+read\b[^;]*\bif\s+true\b/.test(regBlock)) {
    failures.push("registrations block must never allow public read");
  }
}

const visitorBlock = extractBlock(strippedRules, /match\s+\/visitorLogs\/\{logId\}\s*\{/);
if (!visitorBlock) {
  failures.push("Missing match /visitorLogs/{logId} block");
} else {
  if (!/allow\s+read,\s*delete:\s*if\s+isAdmin\(\);/.test(visitorBlock)) {
    failures.push("visitorLogs block must restrict read and delete to isAdmin()");
  }
  if (!/allow\s+create:\s*if\s+isValidVisitorLog\(\);/.test(visitorBlock)) {
    failures.push("visitorLogs create must require isValidVisitorLog()");
  }
  if (/allow\s+read\b[^;]*\bif\s+true\b/.test(visitorBlock)) {
    failures.push("visitorLogs block must never allow public read");
  }
}

const validVisitorBlock = extractBlock(strippedRules, /function\s+isValidVisitorLog\s*\(\s*\)\s*\{/);
if (!validVisitorBlock) {
  failures.push("Missing function isValidVisitorLog()");
} else {
  if (!/consentGranted\s*==\s*true/.test(validVisitorBlock)) {
    failures.push("isValidVisitorLog() must enforce consentGranted == true");
  }
  if (!/hasOnlyAllowedFields\s*\(/.test(validVisitorBlock)) {
    failures.push("isValidVisitorLog() must enforce hasOnlyAllowedFields(...)");
  }
}

if (/allow\s+(?:read,\s*write|write|create|update|delete)\s*:\s*if\s+true\s*;/.test(strippedRules)) {
  failures.push("Forbidden wildcard write rule 'if true;' detected in firestore.rules");
}

// Verify Data Connect operations do not expose PII or admin mutations publicly
const dcChecks = [
  { file: "dataconnect/example/queries.gql", ops: ["ListRegistrations", "GetRegistrationById"] },
  { file: "dataconnect/example/mutations.gql", ops: ["UpdateRegistrationStatus", "CreateClubProject"] },
];

for (const check of dcChecks) {
  const fullPath = path.resolve(ROOT, check.file);
  if (!fs.existsSync(fullPath)) continue;
  const gql = fs.readFileSync(fullPath, "utf8");
  for (const op of check.ops) {
    const opRegex = new RegExp(`(?:query|mutation)\\s+${op}[\\s\\S]*?\\{`);
    const opMatch = opRegex.exec(gql);
    if (opMatch && /@auth\s*\(\s*level\s*:\s*PUBLIC/.test(opMatch[0])) {
      failures.push(`${check.file}: Operation '${op}' must not use @auth(level: PUBLIC)`);
    }
  }
}

if (failures.length > 0) {
  console.error(`FAIL [verify:rules]: ${failures.length} security rule violation(s):`);
  for (const f of failures) {
    console.error(`  - ${f}`);
  }
  process.exit(1);
}

console.log("PASS [verify:rules]: All Firestore Security Rules & Data Connect invariants verified.");
