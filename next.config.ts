import type { NextConfig } from "next";

// Set when building for GitHub Pages, where the site lives under /<repo-name>
// (the deploy workflow passes it in). Empty for local dev and a root domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static export: `next build` writes plain HTML/CSS/JS to out/, servable by any static host.
  // (cacheComponents and partialPrefetching aren't supported with export, so they're off.)
  output: "export",
  basePath,
  // No image server on a static host; the only images are two small logos.
  images: { unoptimized: true },
  // Dev only: let the dev server be opened from this machine's LAN address
  // (e.g. testing on a phone). Without it, the page never hydrates there.
  allowedDevOrigins: ["192.168.8.168"],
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
