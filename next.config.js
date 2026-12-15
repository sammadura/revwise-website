/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // 2026-12-14: getrevwise.com is one page again. The site is /, /book and the two legal
      // pages. Every older address lands somewhere on this site. Nothing leaves the domain.
      { source: '/pricing', destination: '/#pricing', permanent: true },
      { source: '/contact', destination: '/book', permanent: true },
      { source: '/contact/thank-you', destination: '/book', permanent: true },
      { source: '/demo', destination: '/book', permanent: true },
      { source: '/demo-call', destination: '/book', permanent: true },
      { source: '/demo-call/thank-you', destination: '/book', permanent: true },
      { source: '/audit', destination: '/', permanent: true },
      { source: '/preview', destination: '/', permanent: true },
      { source: '/blog', destination: '/', permanent: true },
      { source: '/blog/:slug', destination: '/', permanent: true },
      // Short legal addresses
      { source: '/terms', destination: '/terms-and-conditions', permanent: true },
      { source: '/privacy', destination: '/privacy-policy', permanent: true },
      // Old GHL landing page routes
      { source: '/home-9738-792467', destination: '/', permanent: true },
      { source: '/privacy-policy-293718', destination: '/privacy-policy', permanent: true },
      { source: '/terms-and-conditions-293718', destination: '/terms-and-conditions', permanent: true },
      { source: '/home-:slug', destination: '/', permanent: true },
    ];
  },
};

module.exports = nextConfig;
