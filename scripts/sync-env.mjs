#!/usr/bin/env node
/**
 * Sync .env.local → Vercel for all three environments.
 *
 * Reads each KEY=VALUE from .env.local and pushes it to Vercel (production,
 * preview, development) via `vercel env add`. Existing values are removed first
 * so the push is idempotent. Run this whenever you add or change a variable —
 * keeping .env.local, .env.example, and Vercel in lockstep is the rule.
 *
 *   pnpm run env:sync
 *
 * Requires the Vercel CLI and a linked project (`vercel link`).
 */
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const ENVIRONMENTS = ["production", "preview", "development"];

function parseEnv(text) {
  const out = [];
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key) out.push([key, value]);
  }
  return out;
}

let file;
try {
  file = readFileSync(".env.local", "utf8");
} catch {
  console.error("✗ No .env.local found. Copy .env.example → .env.local first.");
  process.exit(1);
}

const vars = parseEnv(file).filter(([, v]) => v !== "");
if (vars.length === 0) {
  console.error("✗ .env.local has no non-empty variables to sync.");
  process.exit(1);
}

console.log(`Syncing ${vars.length} variable(s) to Vercel...\n`);

for (const [key, value] of vars) {
  for (const target of ENVIRONMENTS) {
    // Remove any existing value (ignore failure if it doesn't exist yet).
    spawnSync("vercel", ["env", "rm", key, target, "-y"], { stdio: "ignore" });
    // Add the new value, piping it on stdin.
    const res = spawnSync("vercel", ["env", "add", key, target], {
      input: value + "\n",
      stdio: ["pipe", "ignore", "inherit"],
    });
    if (res.status === 0) {
      console.log(`  ✓ ${key} → ${target}`);
    } else {
      console.log(`  ✗ ${key} → ${target} (failed)`);
    }
  }
}

console.log("\nDone. Redeploy for changes to take effect: vercel --prod");
