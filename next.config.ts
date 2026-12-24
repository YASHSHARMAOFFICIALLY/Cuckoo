import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  async redirects() {
    return [
      { source: "/calculator", destination: "/tools/mvp-cost-calculator", permanent: true },
      { source: "/services", destination: "/services/mvp-development", permanent: false },
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/case-studies", destination: "/work", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/:file(llms|llms-full).txt", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] }];
  },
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
