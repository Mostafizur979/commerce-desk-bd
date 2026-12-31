import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 is for screenshots, where small interface text must stay sharp.
  images: { qualities: [75, 90] },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
