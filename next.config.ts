import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.kolect.ai",
      },
      {
        protocol: "https",
        hostname: "eu.ui-avatars.com",
      },
      {
        protocol: "https",
        hostname: "app.cal.com",
      },
      {
        protocol: "https",
        hostname: "iad.microlink.io",
      },
    ],
  },
};

export default nextConfig;
