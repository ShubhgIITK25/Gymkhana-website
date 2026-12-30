import type { NextConfig } from "next";
import bodies from "./public/content/bodies/content.json";

// GitHub Pages build: GITHUB_PAGES=true builds plain static files that live under /<repository-name>.
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") : "";

const nextConfig: NextConfig = {
  ...(pages
    ? {
        output: "export",
        distDir: ".next-pages",
        basePath,
        trailingSlash: true,
        images: { loader: "custom", loaderFile: "./lib/image-loader.ts" },
      }
    : {
        // Short links redirect on a real server. Static hosting cannot redirect.
        async redirects() {
          return [
            // The halls had pages of their own before the directory's popup.
            { source: "/cosha/halls/:slug", destination: "/cosha#halls", statusCode: 302 },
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
        cacheComponents: true,
        partialPrefetching: true,
      }),
  experimental: {
    agentFeedback: true,
  },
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
