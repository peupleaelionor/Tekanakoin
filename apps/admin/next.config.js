/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@tekanakoin/ui",
    "@tekanakoin/database",
    "@tekanakoin/auth",
  ],
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

module.exports = nextConfig;
