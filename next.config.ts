import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        hostname: "upload.wikimedia.org",
        protocol: "https",
        port: ""
      }, 
      {
        hostname: "en.wikipedia.org",
        protocol: "https",
        port:""
      }
    ]
  }
};

export default nextConfig;
