/** @type {import('next').NextConfig} */
const isDev = process.argv.includes('dev') || process.argv.some(a => a.includes('dev.js'));
const isBuild = !isDev || process.env.NODE_ENV === 'production' || process.argv.some(a => a.includes('build'));

const nextConfig = {
  ...(isBuild ? { output: 'export' } : {}),
  allowedDevOrigins: [
    '*.run.app',
    '*.asia-east1.run.app',
    'ais-dev-ivfq5ylrzcfyc46tkeybzm-19928233850.asia-east1.run.app',
    'ais-pre-ivfq5ylrzcfyc46tkeybzm-19928233850.asia-east1.run.app',
    'localhost:3000',
    '127.0.0.1:3000'
  ],
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
};

export default nextConfig;
