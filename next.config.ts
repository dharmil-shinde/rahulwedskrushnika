import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF for browsers that support it, WebP for the rest. The source files in public/ stay
    // lossless. Quality 90 is the only one allowed, so every <Image> (default 75) is served at 90:
    // measured on the site's largest images, AVIF at 90 matches or beats the old WebP at 75 for
    // fidelity while being about 38% smaller.
    formats: ["image/avif", "image/webp"],
    qualities: [90],
    // YouTube thumbnails for the video section.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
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
