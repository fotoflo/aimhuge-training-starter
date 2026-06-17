/**
 * Browser-side Supabase client. Use inside Client Components ("use client").
 * Reads the public anon key — all access is governed by Row Level Security.
 */
import { createBrowserClient } from "@supabase/ssr";
import { env } from "@/lib/env";

export function createClient() {
  return createBrowserClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}
