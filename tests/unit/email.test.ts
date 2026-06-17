import { describe, it, expect, vi, beforeEach } from "vitest";

// The env module validates process.env at import time, so set the required
// vars before anything imports it.
beforeEach(() => {
  vi.resetModules();
  process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon-test-key";
  process.env.NEXT_PUBLIC_SITE_URL = "http://localhost:3000";
  delete process.env.RESEND_API_KEY;
});

describe("sendEmail", () => {
  it("no-ops (sent: false) when RESEND_API_KEY is unset", async () => {
    const { sendEmail } = await import("@/lib/email");
    const result = await sendEmail({
      to: "trainee@example.com",
      subject: "Hello",
      html: "<p>hi</p>",
    });
    expect(result.sent).toBe(false);
  });
});

describe("env validation", () => {
  it("throws a readable error when a required var is missing", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    await expect(import("@/lib/env")).rejects.toThrow(/Invalid environment variables/);
  });
});
