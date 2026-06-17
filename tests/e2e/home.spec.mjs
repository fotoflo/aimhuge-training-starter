#!/usr/bin/env node
/**
 * Puppeteer smoke test. Boots a production build, loads the home page, and
 * checks the health endpoint. Run with `pnpm run test:e2e`.
 *
 * Kept deliberately tiny — it's the seed of an e2e suite, and a worked example
 * of driving a headless browser. Add more checks as you build features.
 */
import { spawn } from "node:child_process";
import puppeteer from "puppeteer";

const BASE = "http://localhost:3000";

function waitForServer(url, timeoutMs = 30_000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tick = async () => {
      try {
        const res = await fetch(url);
        if (res.ok) return resolve();
      } catch {
        // not up yet
      }
      if (Date.now() - start > timeoutMs) return reject(new Error("server did not start"));
      setTimeout(tick, 500);
    };
    tick();
  });
}

let server;
let browser;
let failed = false;

try {
  // Assumes `pnpm run build` already ran (CI does this before the e2e step).
  server = spawn("pnpm", ["run", "start"], { stdio: "inherit" });

  await waitForServer(`${BASE}/api/health`);

  // 1. Health endpoint returns ok.
  const health = await (await fetch(`${BASE}/api/health`)).json();
  if (health.status !== "ok") throw new Error(`health not ok: ${JSON.stringify(health)}`);
  console.log("✓ /api/health returns ok");

  // 2. Home page renders the welcome headline.
  browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(BASE, { waitUntil: "networkidle0" });
  const heading = await page.$eval("h1", (el) => el.textContent);
  if (!heading?.includes("Welcome to AimHuge Training")) {
    throw new Error(`unexpected heading: ${heading}`);
  }
  console.log("✓ home page renders the welcome headline");

  console.log("\nAll e2e checks passed.");
} catch (err) {
  failed = true;
  console.error("\n✗ e2e failed:", err.message);
} finally {
  if (browser) await browser.close();
  if (server) server.kill();
  process.exit(failed ? 1 : 0);
}
