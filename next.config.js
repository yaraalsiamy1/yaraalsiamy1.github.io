/** @type {import('next').NextConfig} */
// Static export (outputs to /out). Used by both GitHub Pages and Railway.
// NEXT_PUBLIC_BASE_PATH is set only by the GitHub Pages workflow (/port_yara).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: { unoptimized: true },
  ...(basePath && { basePath, assetPrefix: basePath }),
};

module.exports = nextConfig;
