import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  async redirects() {
    return [
      {
        source: "/instagram",
        destination: "https://www.instagram.com/rangbareilly/",
        permanent: true,
      },
      {
        source: "/googleprofile",
        destination: "https://maps.app.goo.gl/6xhXaAbpVNG6VWch6",
        permanent: true,
      },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
      },
    ],
  },
};

export default nextConfig;
