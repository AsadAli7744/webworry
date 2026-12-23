import type { NextConfig } from "next";

// Every page is static, so the build in out/ can be hosted anywhere.
// Images are already sized and compressed as WebP.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Hides the round Next.js badge in the corner while running `npm run dev`. It never shows on the live site.
  devIndicators: false,
};

export default config;
