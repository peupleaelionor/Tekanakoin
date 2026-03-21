/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@sozando/ui",
    "@sozando/database",
    "@sozando/auth",
    "@sozando/search",
    "@sozando/payments",
    "@sozando/ai",
    "@sozando/chat",
    "@sozando/analytics",
    "@sozando/notifications",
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
