import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Render runs `next start`; no static export, because route handlers and SSE need a Node server.
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
