import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/data/site";

/** /robots.txt：允许抓取并指向 sitemap（AC-BLOG-05-3） */
export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${base}/sitemap.xml`,
  };
}
