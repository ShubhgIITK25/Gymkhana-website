import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...["snt", "anc", "mnc", "gns"].map((council) => ({
        source: `/councils/${council}`,
        destination: `/${council}`,
        statusCode: 302,
      })),
      ...Object.entries({ pclub: "snt", auv: "snt", descon: "snt", financeclub: "snt", football: "gns" }).map(([slug, council]) => ({
        source: `/clubs/${slug}`,
        destination: `/${council}/clubs/${slug}`,
        statusCode: 302,
      })),
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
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
