/**
 * Validated environment variables.
 *
 * Import `env` anywhere instead of reaching into `process.env` directly. If a
 * required variable is missing or malformed, the app fails fast at startup with
 * a readable message — far better than a mysterious `undefined` deep in a
 * request handler.
 *
 * Add a new variable here AND in `.env.example`, then sync it to Vercel
 * (`pnpm run env:sync`). The three must always agree.
 */
import { z } from "zod";

const schema = z.object({
  // Supabase — public (browser-safe)
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),

  // Supabase — server-only secret (optional; only admin paths need it)
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),

  // Site
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),

  // Resend — optional. Absent ⇒ email is logged, not sent.
  RESEND_API_KEY: z.string().optional(),
  RESEND_FROM: z.string().optional(),
});

// NEXT_PUBLIC_* vars must be referenced statically for Next to inline them in
// the client bundle, so we build the object explicitly rather than passing
// `process.env` wholesale.
const parsed = schema.safeParse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  RESEND_FROM: process.env.RESEND_FROM,
});

if (!parsed.success) {
  const issues = parsed.error.issues
    .map((i) => `  • ${i.path.join(".")}: ${i.message}`)
    .join("\n");
  throw new Error(
    `Invalid environment variables:\n${issues}\n\nCopy .env.example → .env.local and fill in the values.`,
  );
}

export const env = parsed.data;
