/** @type {import('next').NextConfig} */
// When GITHUB_PAGES=true (set by the GitHub Actions workflow), the site is
// built as a static export under the repo sub-path. Otherwise (Railway etc.)
// it builds exactly as before.
const isGithubPages = process.env.GITHUB_PAGES === 'true';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: { unoptimized: true },
  ...(isGithubPages && {
    output: 'export',
    trailingSlash: true,
    basePath,
    assetPrefix: basePath || undefined,
  }),
};

module.exports = nextConfig;
