import type { NextConfig } from "next";

/**
 * Static export configuration.
 *
 * - `output: 'export'` writes a fully static site to `out/`.
 * - `trailingSlash: true` emits `about/index.html`, which resolves the same on
 *   Apache, Nginx, GitHub Pages, Cloudflare Pages, Netlify and Vercel.
 * - `NEXT_PUBLIC_BASE_PATH` is only needed when hosting under a sub-path
 *   (e.g. GitHub Pages project sites: `/aps-website`).
 * - Images are pre-optimised at build time by `scripts/optimize-images.ts`,
 *   so the Next.js image optimiser (which needs a server) is disabled.
 * - Cache Components is intentionally off: this site has no request-time data,
 *   and `dynamicParams = false` (404 for unknown product slugs) requires it off.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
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
