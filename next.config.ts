import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: let the dev server be opened from this machine's LAN address
  // (e.g. testing on a phone). Without it, the page never hydrates there.
  allowedDevOrigins: ["192.168.8.168"],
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
