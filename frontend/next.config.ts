import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Provide empty turbopack config to suppress the warning
  turbopack: {},
  // Keep webpack configuration for compatibility
  webpack: (config, { isServer }) => {
    // Add any custom webpack configurations here if needed
    return config;
  },
};

export default nextConfig;