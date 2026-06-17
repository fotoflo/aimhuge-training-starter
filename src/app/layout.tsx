import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://starter.aimhuge.com"),
  title: "You did it — AimHuge Training Starter",
  description:
    "Your AimHuge AI-coding training starter, live on Vercel. Next.js 16 + Supabase + Vercel with Claude Code wired in — add your keys to finish wiring it up.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
