import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the build honest — surface type errors in CI rather than silently
  // shipping them. (Trainees: do not set this to `true`.)
  typescript: { ignoreBuildErrors: false },
};

export default nextConfig;
