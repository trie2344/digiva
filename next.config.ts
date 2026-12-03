
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,

  images: {
  remotePatterns: [
    {
      protocol: "https",
      hostname: "cdn.sanity.io",
    },
    {
      protocol: "https",
      hostname: "lh3.googleusercontent.com",
    },
  ],
},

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
