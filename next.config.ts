import type { NextConfig } from "next";

// Static export for GitHub Pages. The site lives at
// https://nabeel-ahmad-pk.github.io/ (user site root), so the base path is empty.
// Set NEXT_PUBLIC_BASE_PATH to "/portfolio" only for a project site.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
