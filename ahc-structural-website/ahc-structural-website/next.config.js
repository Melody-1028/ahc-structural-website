/** @type {import('next').NextConfig} */
const nextConfig = {
  // 优化 Unsplash 外部图片加载，避免警告/错误
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  // 确保 App Router 静态导出兼容（Vercel 默认支持，此处保留扩展性）
  output: 'standalone',
};

export default nextConfig;
