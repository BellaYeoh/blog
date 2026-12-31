import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { getSiteUrl } from "@/data/site";

/** /sitemap.xml：首页 + 全部文章 URL（AC-BLOG-05-2） */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const posts = getAllPosts().map((post) => ({
    url: `${base}/posts/${post.slug}`,
    lastModified: post.date,
  }));

  return [
    {
      url: `${base}/`,
      lastModified: new Date(),
    },
    ...posts,
  ];
}
