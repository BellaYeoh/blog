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
} as const;

/**
 * 站点基础 URL（末尾不带 /），用于 metadataBase / sitemap / robots / og:url。
 *
 * 取值优先级：
 * 1. `NEXT_PUBLIC_SITE_URL` —— 手动指定（自定义域名，或 Vercel 默认域名）；
 * 2. `VERCEL_PROJECT_PRODUCTION_URL` —— Vercel 构建/运行时自动注入的项目正式域名
 *    （形如 `https://<project>.vercel.app`），用于「无自定义域名、直接用 Vercel 默认域名上线」；
 * 3. `http://localhost:3000` —— 本地开发兜底。
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const raw = explicit || (vercelDomain ? `https://${vercelDomain.replace(/^https?:\/\//, "")}` : "");

  if (!raw && process.env.VERCEL) {
    console.warn(
      "[site] 未找到站点 URL：NEXT_PUBLIC_SITE_URL 与 VERCEL_PROJECT_PRODUCTION_URL 都缺失，" +
        "sitemap / robots / og:url 将回退到 http://localhost:3000，请在 Vercel 环境变量中设置 NEXT_PUBLIC_SITE_URL。",
    );
  }

  return (raw || "http://localhost:3000").replace(/\/+$/, "");
}
