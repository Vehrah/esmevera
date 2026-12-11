/** @type {import('next').NextConfig} */

const nextConfig = {
  allowedDevOrigins: ["172.20.10.3", "127.0.0.1"],

  devIndicators: {
    position: "bottom-right",
  },
};

export default nextConfig;