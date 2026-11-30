
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,

  images: {
    // Serve original image URLs instead of using /_next/image.
    // Useful when Cloudflare Images optimization is not configured.
    unoptimized: true,
  },
};

export default nextConfig;
