import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 本站为全静态 SSG（generateStaticParams + 构建时读取 posts/）；
  // 不启用 cacheComponents / partialPrefetching：脚手架默认开启后会把页脚 new Date() 判为
  // 不稳定值导致 /_not-found 预渲染失败（见 BLOG-PLAN-001 M01 记录）。
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
