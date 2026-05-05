/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  env: {
    NEXT_PUBLIC_PROXY_URL:
      process.env.services__proxy__http__0 ||
      process.env.services__proxy__https__0,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.microlink.io",
      },
    ],
  },
}

export default nextConfig;
