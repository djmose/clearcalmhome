import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder photography from Unsplash. Remove once the owner's photos are in /public.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // Send www.clearcalmhome.com to clearcalmhome.com, so the site has one main address.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.clearcalmhome.com" }],
        destination: "https://clearcalmhome.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
