import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { agentFeedback: true },
  htmlLimitedBots: /.*/,
  outputFileTracingIncludes: {
    "/": ["./content/projects/*.json"],
    "/proyectos/**": ["./content/projects/*.json"],
    "/sitemap.xml": ["./content/projects/*.json"],
  },
};

export default nextConfig;
