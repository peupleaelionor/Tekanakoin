/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static files in `out/`. Vercel can publish them from the repo root
  // or from apps/web, without a Next.js server or a Prisma build.
  output: "export",
  trailingSlash: true,
  eslint: { ignoreDuringBuilds: true },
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
    unoptimized: true,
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
