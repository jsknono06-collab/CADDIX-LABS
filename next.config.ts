import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/",
        destination: "/quriss.html",
      },
    ];
  },
};

export default nextConfig;
