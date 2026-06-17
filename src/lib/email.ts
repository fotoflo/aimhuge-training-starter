/**
 * Optional email sending via Resend.
 *
 * Resend is an OPTIONAL dependency. If `RESEND_API_KEY` is unset (or the
 * package isn't installed), `sendEmail` logs the message to the console and
 * returns `{ sent: false }` instead of throwing — so the app runs fine in
 * development and in CI without any email config.
 */
import { env } from "@/lib/env";

interface SendArgs {
  to: string | string[];
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: SendArgs): Promise<{ sent: boolean }> {
  if (!env.RESEND_API_KEY) {
    console.info(`[email] RESEND_API_KEY not set — skipping send to ${to}: "${subject}"`);
    return { sent: false };
  }

  // Dynamic import so the optional dependency is only loaded when actually used.
  const { Resend } = await import("resend");
  const resend = new Resend(env.RESEND_API_KEY);

  await resend.emails.send({
    from: env.RESEND_FROM ?? "AimHuge Training <onboarding@resend.dev>",
    to: Array.isArray(to) ? to : [to],
    subject,
    html,
  });

  return { sent: true };
}
