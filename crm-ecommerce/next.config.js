/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [],
  },
  experimental: {
    // Enables `@/` path alias in JS (no tsconfig needed)
  },
};

module.exports = nextConfig;
