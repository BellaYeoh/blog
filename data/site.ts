/**
 * 站点基础配置（C-05 站点素材待用户提供，当前为占位值，可随时替换）。
 */
export const siteConfig = {
  /** 站点名（占位） */
  name: "我的博客",
  /** 作者名（占位） */
  author: "站长",
  /** 站点描述（占位） */
  description: "记录技术实践、踩坑复盘与独立观点。",
  /** 联系邮箱（占位） */
  email: "your-email@example.com",
} as const;

/**
 * 站点基础 URL：优先 NEXT_PUBLIC_SITE_URL，本地默认 http://localhost:3000（末尾不带 /）。
 * 用于 metadataBase / sitemap / robots / og:url。
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}
