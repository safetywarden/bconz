import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // pia.bconz.com is the PIA app; its copies of public pages belong on www.
  async redirects() {
    return [
      // HARM was renamed READi; keep old links and search results working.
      { source: "/platform/harm", destination: "/platform/readi", permanent: true },
      // First address of the medical image licensing page.
      { source: "/data-partners/sell-medical-images", destination: "/data-partners/sell-medical-images-ai-training", permanent: true },
      // URLs from the old WordPress site (before the healthcare-data relaunch). They are still in
      // search indexes and backlinks; send them to the nearest current page instead of a 404.
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/career", destination: "/about", permanent: true },
      { source: "/author/:slug*", destination: "/about", permanent: true },
      { source: "/category/:slug*", destination: "/insights", permanent: true },
      { source: "/:y(\\d{4})/:m(\\d{2})/:d(\\d{2})/:slug*", destination: "/insights", permanent: true },
      {
        source: "/:page(services|proprty-management-services|project-progress-monitoring|progress-monitoring|sustainability|smart-mobility)",
        destination: "/solutions",
        permanent: true,
      },
      // readi.bconz.com shows only the READi hub; every other page lives on www.
      {
        source: "/:path((?!readi$|api|_next)[^.]+)",
        has: [{ type: "host", value: "readi.bconz.com" }],
        destination: "https://www.bconz.com/:path",
        permanent: false,
      },
      {
        source: "/:path((?!pia|api|_next)[^.]+)",
        has: [{ type: "host", value: "pia.bconz.com" }],
        destination: "https://www.bconz.com/:path",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/pia/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Partner preview images, shown on the request page only; keep them out of search and image results.
        source: "/previews/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, noimageindex" }],
      },
    ];
  },
};

export default nextConfig;
