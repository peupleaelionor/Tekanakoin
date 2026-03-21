/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@sozando/ui",
    "@sozando/database",
    "@sozando/auth",
  ],
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

module.exports = nextConfig;
