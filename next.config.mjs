/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "admin.brazzale.com",
        pathname: "/wp-content/uploads/**", // This is for WP
      },
      {
        protocol: "https",
        hostname: "admin.brazzale.com",
        pathname: "/wp-content/uploads/**", // This is for WP
      },
    ],
  },
};

export default nextConfig;
