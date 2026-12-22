import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/work", destination: "/", permanent: false },
      { source: "/services", destination: "/", permanent: false },
      { source: "/systems", destination: "/", permanent: false },
      { source: "/blog", destination: "/", permanent: false },
      { source: "/other-builds", destination: "/", permanent: false },
      { source: "/admin", destination: "/", permanent: false },
      { source: "/admin/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
