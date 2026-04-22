import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  // Enables trailing slash for cleaner Vercel URLs (optional)
  // trailingSlash: true,
};

export default nextConfig;
