/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  serverExternalPackages: ['pdf-lib'],
  async redirects() {
    return [
      { source: '/about', destination: '/himanshou-mehtta', permanent: true },
      { source: '/founder', destination: '/himanshou-mehtta', permanent: true },
    ];
  },
  webpack: (config, { dev }) => {
    if (!dev) { config.cache = false; }
    return config;
  },
};
module.exports = nextConfig;
