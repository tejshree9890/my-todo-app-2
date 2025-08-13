import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "cdn.pixabay.com", 
      "picsum.photos",
      "fastly.picsum.photos" 
    ],
  },
};

export default nextConfig;
