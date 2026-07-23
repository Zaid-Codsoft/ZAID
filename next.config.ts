import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Project screenshots are text/UI-heavy, so keep a high-quality option
    // available (Next 16 defaults to a 75-only quality whitelist, which
    // over-compresses fine UI text when re-encoded to WebP/AVIF).
    qualities: [75, 90, 100],
  },
};

export default nextConfig;
