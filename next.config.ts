import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Product photography is not in the repo yet. Drop files into /public/products
    // and set `image` on each variant in lib/products.ts, or point at your CDN by
    // adding its hostname below.
    remotePatterns: [
      { protocol: "https", hostname: "**.cloudfront.net" },
      { protocol: "https", hostname: "**.shopifycdn.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
