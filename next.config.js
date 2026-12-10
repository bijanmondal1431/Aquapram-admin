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
    API_END_POINT:
      process.env.API_END_POINT ||
      (process.env.NODE_ENV === "development"
        ? "http://localhost:8000/api/v1"
        : "https://api.aquapram.in/api/v1"),
    API_TOKEN: "",
  },
};

module.exports = nextConfig;
