/** @type {import('next').NextConfig} */
const path = require("path");

const nextConfig = {
  outputFileTracingRoot: path.join(__dirname, "../.."),
  eslint: { ignoreDuringBuilds: true },
  transpilePackages: [
    "@tekanakoin/ui",
    "@tekanakoin/database",
    "@tekanakoin/auth",
    "@tekanakoin/search",
    "@tekanakoin/payments",
    "@tekanakoin/ai",
    "@tekanakoin/chat",
    "@tekanakoin/analytics",
    "@tekanakoin/notifications",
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
