/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
    domains: [
      "localhost",
      "assets.stayuncle.com",
      "stayuncle.s3.ap-south-1.amazonaws.com",
      "via.placeholder.com",
    ],
  },
  env: {
    API_END_POINT: "https://api.sayanwebwork.site/api/v1",
    // API_END_POINT: "http://65.0.243.48/api/v1",
    // API_END_POINT: "http://localhost:3000/api/v1",
    API_TOKEN: "",
  },
};

module.exports = nextConfig;
