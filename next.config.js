/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'placehold.co' },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  async redirects() {
    return [
      { source: '/blog', destination: '/stack-report', permanent: true },
      { source: '/blog/:slug', destination: '/stack-report/:slug', permanent: true },
      // Short booking link: stackconsultingai.com/book -> Google Calendar booking page (temporary so it can be repointed)
      { source: '/book', destination: 'https://calendar.app.google/ETg6rLgxWWS855y9A', permanent: false },
    ];
  },
};

module.exports = nextConfig;
