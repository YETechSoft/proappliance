import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/reviews',
        destination: '/#customer-reviews',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
