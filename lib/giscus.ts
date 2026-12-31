export type GiscusConfig = {
  repo: string;
  repoId: string;
  category: string;
  categoryId: string;
};

/**
 * 读取 giscus 环境变量；任一项缺失返回 null（评论区不渲染，AC-BLOG-13-3）。
 */
export function getGiscusConfig(): GiscusConfig | null {
  const repo = process.env.NEXT_PUBLIC_GISCUS_REPO?.trim();
  const repoId = process.env.NEXT_PUBLIC_GISCUS_REPO_ID?.trim();
  const category = process.env.NEXT_PUBLIC_GISCUS_CATEGORY?.trim();
  const categoryId = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID?.trim();
  if (!repo || !repoId || !category || !categoryId) return null;
  return { repo, repoId, category, categoryId };
}
