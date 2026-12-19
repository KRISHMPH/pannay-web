import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "qbltoqqchjaekzkibgrn.supabase.co",
      },
    ],
  },
};

export default nextConfig;
