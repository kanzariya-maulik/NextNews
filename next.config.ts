import type { NextConfig } from "next";
const withPWA = require("@ducanh2912/next-pwa").default({
  dest: "public",
  cacheOnFrontEndNav: true,
  aggressiveFrontEndNavCaching: true,
  reloadOnOnline: true,
  swcMinify: true,
  disable: false, // Enable PWA in dev too for testing if needed, or process.env.NODE_ENV === "development"
  workboxOptions: {
    disableDevLogs: true,
  },
});

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
         protocol: "http",
         hostname: "**",
      }
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *", // REQUIRED: Allows AWS Connect to display this app in an iframe
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*", // Helpful for API calls from client scripts
          },
        ],
      },
    ];
  },
};

export default withPWA(nextConfig);
