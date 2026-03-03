import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",          // 静态导出到 out/ 目录
  trailingSlash: true,       // /about -> /about/index.html，静态托管更稳
  images: {
    unoptimized: true,       // GitHub Pages 没有 Image Optimization 服务
  },
};

export default nextConfig;
