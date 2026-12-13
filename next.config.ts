import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Render runs `next start`; no static export, because route handlers and SSE need a Node server.
  poweredByHeader: false,
  reactStrictMode: true,
  // `next dev` would otherwise write AGENTS.md into the repo; agent guidance lives in CLAUDE.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
