const live = process.env.NODE_ENV === "production";
const api = new URL(process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api").origin;
const google = "https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://*.google.com https://*.google.co.uk";

// What a page may load. Inline scripts stay allowed: the pages are built ahead
// of time, and the stricter way (a new code on every visit) would end that.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://*.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  `connect-src 'self' ${api} ${google}`,
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // scripts/build.mjs builds into its own folder, then swaps it in.
  distDir: process.env.NEXT_DIST || ".next",
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // The development server needs scripts and sockets these would block.
          ...(live ? [{ key: "Content-Security-Policy", value: csp }, { key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
        ],
      },
    ];
  },
  // This site has no property listings: old /properties links go to the city guides.
  async redirects() {
    return [
      { source: "/properties", destination: "/top-uk-cities", permanent: true },
      { source: "/properties/:path*", destination: "/top-uk-cities", permanent: true },
    ];
  },
};

export default nextConfig;
