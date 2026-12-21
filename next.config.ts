import type { NextConfig } from "next";
import bodies from "./public/content/bodies/content.json";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...["snt", "anc", "mnc", "gns"].map((council) => ({
        source: `/councils/${council}`,
        destination: `/${council}`,
        statusCode: 302,
      })),
      ...bodies.clubs.map((club) => ({
        source: `/clubs/${club.slug}`,
        destination: `/${club.council}/clubs/${club.slug}`,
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
