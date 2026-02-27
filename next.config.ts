import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "spidermedia.ru",
      },
    ],
  },
};

export default nextConfig;
