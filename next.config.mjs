/** @type {import('next').NextConfig} */
const nextConfig = {
  // This site has no property listings: old /properties links go to the city guides.
  async redirects() {
    return [
      { source: "/properties", destination: "/top-uk-cities", permanent: true },
      { source: "/properties/:path*", destination: "/top-uk-cities", permanent: true },
    ];
  },
};

export default nextConfig;
