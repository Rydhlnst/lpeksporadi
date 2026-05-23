import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "eksporinaja.com",
      },
    ],
    minimumCacheTTL: 60 * 60 * 24,
  },
};

export default nextConfig;
