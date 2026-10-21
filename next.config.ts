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
