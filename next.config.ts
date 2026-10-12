import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    qualities: [75, 85],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 1920, 2400],
  },
  async redirects() {
    // Preserve legacy WordPress URLs.
    return [
      { source: "/holy-camp", destination: "/retreat", permanent: true },
      { source: "/twin-room", destination: "/retreat#rooms", permanent: true },
      { source: "/about-us", destination: "/team", permanent: true },
      { source: "/spa-treatments", destination: "/packages#extras", permanent: true },
      { source: "/additional-activites", destination: "/packages#extras", permanent: true },
      { source: "/level-1", destination: "/surf#levels", permanent: true },
      { source: "/level-1-2-2", destination: "/surf#levels", permanent: true },
      { source: "/level-1-3", destination: "/surf#levels", permanent: true },
      { source: "/level-2-1", destination: "/surf#levels", permanent: true },
      { source: "/level-2-2", destination: "/surf#levels", permanent: true },
      { source: "/our-blog", destination: "/", permanent: false },
      { source: "/elementor-10643", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
