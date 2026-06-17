import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-20">
      <div className="mb-3 inline-flex items-center gap-2 self-start rounded-full border border-card-border px-3 py-1 text-xs text-foreground/60">
        <span className="h-2 w-2 rounded-full bg-accent" />
        AimHuge · AI-Coding Training
      </div>

      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Welcome to AimHuge Training
      </h1>

      <p className="mt-4 max-w-xl text-lg text-foreground/70">
        This is your starter project — Next.js 16, Supabase, and Vercel, with
        Claude Code wired in. Everything you need to learn how to ship real
        software with an AI pair-programmer.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {user ? (
          <Link
            href="/dashboard"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-black hover:opacity-90"
          >
            Go to your dashboard →
          </Link>
        ) : (
          <Link
            href="/login"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-black hover:opacity-90"
          >
            Sign in to get started →
          </Link>
        )}
        <a
          href="https://github.com/anthropics/claude-code"
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-card-border px-5 py-2.5 text-sm font-medium hover:border-accent"
        >
          Claude Code docs
        </a>
      </div>

      <ol className="mt-14 space-y-3 text-sm text-foreground/70">
        <li>
          <span className="font-mono text-accent">1.</span> Read{" "}
          <code className="rounded bg-surface-2 px-1.5 py-0.5">docs/your-first-task.md</code>
        </li>
        <li>
          <span className="font-mono text-accent">2.</span> Run{" "}
          <code className="rounded bg-surface-2 px-1.5 py-0.5">claude</code> in your terminal
        </li>
        <li>
          <span className="font-mono text-accent">3.</span> Hand it the task and watch it work
        </li>
      </ol>
    </main>
  );
}
