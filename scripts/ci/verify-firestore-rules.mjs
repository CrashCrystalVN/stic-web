#!/usr/bin/env node
/**
 * Gate 1C: Firestore Security Rules Invariant Check.
 * Verifies core security invariants in firestore.rules before any build/deploy.
 */
import fs from "node:fs";
import path from "node:path";

const rulesPath = path.resolve(process.cwd(), "firestore.rules");
if (!fs.existsSync(rulesPath)) {
  console.error("FAIL [verify:rules]: firestore.rules not found.");
  process.exit(1);
}

const content = fs.readFileSync(rulesPath, "utf8");
const failures = [];

function requirePattern(description, regex) {
  if (!regex.test(content)) {
    failures.push(`Missing required invariant: ${description}`);
  }
}

function forbidPattern(description, regex) {
  if (regex.test(content)) {
    failures.push(`Forbidden insecure rule detected: ${description}`);
  }
}

requirePattern("rules_version = '2'", /rules_version\s*=\s*'2'/);
requirePattern(
  "isAdmin() requires email_verified == true",
  /function\s+isAdmin\(\)[\s\S]*?email_verified',\s*false\)\s*==\s*true/
);
requirePattern(
  "registrations restricts read/delete to isAdmin()",
  /match\s+\/registrations\/\{registrationId\}[\s\S]*?allow\s+read,\s*delete:\s*if\s+isAdmin\(\);/
);
requirePattern(
  "visitorLogs restricts read/delete to isAdmin()",
  /match\s+\/visitorLogs\/\{logId\}[\s\S]*?allow\s+read,\s*delete:\s*if\s+isAdmin\(\);/
);
requirePattern(
  "visitorLogs create requires isValidVisitorLog()",
  /match\s+\/visitorLogs\/\{logId\}[\s\S]*?allow\s+create:\s*if\s+isValidVisitorLog\(\);/
);
requirePattern(
  "isValidVisitorLog() enforces consentGranted == true",
  /function\s+isValidVisitorLog\(\)[\s\S]*?consentGranted\s*==\s*true/
);
requirePattern(
  "isValidVisitorLog() enforces hasOnlyAllowedFields",
  /function\s+isValidVisitorLog\(\)[\s\S]*?hasOnlyAllowedFields\(/
);

forbidPattern("Wildcard allow read, write: if true", /allow\s+read,\s*write:\s*if\s+true\s*;/);
forbidPattern("Public allow write: if true", /allow\s+write:\s*if\s+true\s*;/);

if (failures.length > 0) {
  console.error(`FAIL [verify:rules]: ${failures.length} security rule violation(s):`);
  for (const f of failures) {
    console.error(`  - ${f}`);
  }
  process.exit(1);
}

console.log("PASS [verify:rules]: All Firestore Security Rules invariants verified.");
