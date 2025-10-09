import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  ieslint: {
    ignoreDuringBuilds: true, // Bỏ qua lỗi ESLint khi build trên Vercel
  },
  typescript: {
    ignoreBuildErrors: true, // (Tuỳ chọn) bỏ qua lỗi TypeScript khi build
  },
};

export default nextConfig;
