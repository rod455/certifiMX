/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@certifimx/shared'],
  experimental: {
    typedRoutes: true,
  },
};

export default nextConfig;
