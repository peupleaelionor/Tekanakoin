/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@mabeleshop/ui",
    "@mabeleshop/database",
    "@mabeleshop/auth",
  ],
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

module.exports = nextConfig;
