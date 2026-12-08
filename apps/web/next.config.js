/** @type {import('next').NextConfig} */
const nextConfig = {
  // The Vercel project root is the monorepo, which looks for /.next.
  distDir: process.env.VERCEL ? "../../.next" : ".next",
  typescript: {
    ignoreBuildErrors: !!process.env.VERCEL,
  },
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
