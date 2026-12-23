import type { NextConfig } from "next";

// Static export for GitHub Pages. The site lives at
// https://nahmad-cc.github.io/portfolio/, so assets need the /portfolio prefix.
// Set NEXT_PUBLIC_BASE_PATH to "" when serving from a custom domain root.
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
