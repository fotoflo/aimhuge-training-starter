import Link from "next/link";

// The keys this starter needs, mirroring https://aimhuge.com/workshops/setup
// and .env.example. Required first; optional ones flagged.
const KEYS: { name: string; note: string; optional?: boolean }[] = [
  {
    name: "NEXT_PUBLIC_SUPABASE_URL",
    note: "Supabase → Project Settings → API · “Project URL”",
  },
  {
    name: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    note: "Supabase → API · the “anon / public” key",
  },
  {
    name: "NEXT_PUBLIC_SITE_URL",
    note: "Your site’s base URL — localhost in dev, your domain in prod",
  },
  {
    name: "SUPABASE_SERVICE_ROLE_KEY",
    note: "Supabase → API · “service_role” (secret, server-only)",
    optional: true,
  },
  {
    name: "RESEND_API_KEY",
    note: "resend.com → API Keys — only if you want to send email",
    optional: true,
  },
];

const SETUP_URL = "https://aimhuge.com/workshops/setup";
const REPO_URL = "https://github.com/fotoflo/aimhuge-training-starter";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-20">
      {/* brand chip */}
      <div className="mb-6 inline-flex items-center gap-2 self-start rounded-full border border-card-border px-3 py-1 text-xs text-foreground/60">
        <span className="h-2 w-2 rounded-full bg-accent" />
        AimHuge · AI-Coding Training
      </div>

      <p className="text-sm font-semibold uppercase tracking-wider text-accent">
        You did it 🎉
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        Congratulations — your app is live.
      </h1>
      <p className="mt-4 text-lg text-foreground/70">
        This is your AimHuge training starter, deployed on Vercel. The stack
        works: Next.js&nbsp;16, Supabase, and Vercel, with Claude Code wired in.
        One step left — connect it to your services by adding your keys.
      </p>

      {/* keys */}
      <section className="mt-10 rounded-xl border border-card-border bg-surface-2 p-6">
        <h2 className="text-base font-semibold">Next: add your keys</h2>
        <p className="mt-1 text-sm text-foreground/60">
          Copy the example file, fill in the values, then sync them to Vercel:
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-card-border bg-background p-3 text-xs leading-relaxed">
          <code>{`cp .env.example .env.local   # then fill in the keys below
pnpm run env:sync            # push them to Vercel`}</code>
        </pre>
        <ul className="mt-4 space-y-2.5 text-sm">
          {KEYS.map((k) => (
            <li key={k.name} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <code className="rounded bg-background px-1.5 py-0.5 text-accent">
                {k.name}
              </code>
              {k.optional && (
                <span className="text-[10px] font-medium uppercase tracking-wide text-foreground/40">
                  optional
                </span>
              )}
              <span className="text-foreground/55">— {k.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={SETUP_URL}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-black hover:opacity-90"
        >
          Full setup guide →
        </a>
        <Link
          href="/login"
          className="rounded-lg border border-card-border px-5 py-2.5 text-sm font-medium hover:border-accent"
        >
          Sign in (once your keys are set)
        </Link>
      </div>

      <p className="mt-12 text-xs text-foreground/40">
        Built from the{" "}
        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer"
          className="text-foreground/60 hover:text-accent"
        >
          AimHuge training starter
        </a>
        {" · "}
        <a
          href="https://aimhuge.com"
          target="_blank"
          rel="noreferrer"
          className="text-foreground/60 hover:text-accent"
        >
          aimhuge.com
        </a>
      </p>
    </main>
  );
}
