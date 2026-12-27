import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGitHubPages
    ? {
        output: "export",
        trailingSlash: true,
        images: {
          loader: "custom",
          loaderFile: "./lib/image-loader.ts",
        },
      }
    : {
        images: {
          formats: ["image/avif", "image/webp"],
          deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
          imageSizes: [64, 96, 128, 256, 384],
          minimumCacheTTL: 60 * 60 * 24 * 30,
        },
      }),
};

export default nextConfig;
