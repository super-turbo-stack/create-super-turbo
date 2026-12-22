/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/docs", destination: "/docs/getting-started/introduction", permanent: false }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
