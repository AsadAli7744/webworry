import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This folder is the project root (a stray lockfile in the parent folder confuses Next's auto-detection).
  outputFileTracingRoot: __dirname,
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  // Hides the round "N" Next.js dev badge (bottom-left). It only ever shows in `npm run dev`, never on the live site.
  devIndicators: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    // One canonical host: webworry.com permanently redirects to www.webworry.com.
    // The bare domain is forwarded to www at GoDaddy, so www must never redirect back.
    return [{ source: "/:path*", has: [{ type: "host", value: "webworry.com" }], destination: "https://www.webworry.com/:path*", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
