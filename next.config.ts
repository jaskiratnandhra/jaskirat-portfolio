import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.70"],
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/portfolio.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
