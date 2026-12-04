import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 75 is the default; gallery screenshots ask for 85 because they carry small interface text.
    qualities: [75, 85],
  },
};

export default nextConfig;
