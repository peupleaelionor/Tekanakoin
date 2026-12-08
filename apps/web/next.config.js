/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@mabeleshop/ui",
    "@mabeleshop/database",
    "@mabeleshop/auth",
    "@mabeleshop/search",
    "@mabeleshop/payments",
    "@mabeleshop/ai",
    "@mabeleshop/chat",
    "@mabeleshop/analytics",
    "@mabeleshop/notifications",
  ],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

module.exports = nextConfig;
