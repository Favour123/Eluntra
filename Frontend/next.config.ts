import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: [
    '*.run.app',
    '*.europe-west3.run.app',
    'ais-dev-rer2gzs5xwl2x6pjskfyob-278354010467.europe-west3.run.app',
    'ais-pre-rer2gzs5xwl2x6pjskfyob-278354010467.europe-west3.run.app',
    'localhost',
    '127.0.0.1',
  ],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
