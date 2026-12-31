import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  summary?: string;
};

export type Post = PostMeta & { content: string };

const DEFAULT_POSTS_DIR = path.join(process.cwd(), "posts");
const EXT_RE = /\.(md|mdx)$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** frontmatter 校验失败（缺失 / 非法字段） */
export class FrontmatterError extends Error {
  constructor(fileName: string, field: string, reason: "missing" | "invalid" = "missing") {
    super(
      `Invalid frontmatter in ${fileName}: ${reason === "missing" ? "missing" : "invalid"} required field "${field}"`,
    );
    this.name = "FrontmatterError";
  }
}

function normalizeDate(fileName: string, value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && DATE_RE.test(value.trim())) {
    return value.trim();
  }
  if (value === undefined || value === null || value === "") {
    throw new FrontmatterError(fileName, "date", "missing");
  }
  throw new FrontmatterError(fileName, "date", "invalid");
}

function normalizeTags(fileName: string, value: unknown): string[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.some((tag) => typeof tag !== "string" || tag.trim() === "")) {
    throw new FrontmatterError(fileName, "tags", "invalid");
  }
  return value.map((tag) => (tag as string).trim());
}

/**
 * 解析单篇文章：slug = 文件名去扩展名；title / date 必填，缺失或非法即抛 FrontmatterError
 * （错误信息包含文件名与字段名，AC-BLOG-01-3）。
 */
export function parsePostFile(fileName: string, raw: string): Post {
  const { data, content } = matter(raw);
  const title = typeof data.title === "string" ? data.title.trim() : "";
  if (!title) {
    throw new FrontmatterError(fileName, "title", "missing");
  }
  const date = normalizeDate(fileName, data.date);
  const tags = normalizeTags(fileName, data.tags);
  const summary =
    typeof data.summary === "string" && data.summary.trim() ? data.summary.trim() : undefined;
  const slug = fileName.replace(EXT_RE, "");
  return { slug, title, date, tags, summary, content };
}

/** 读取全部文章，按发布日期从新到旧排序；目录不存在返回空数组 */
export function getAllPosts(postsDir: string = DEFAULT_POSTS_DIR): Post[] {
  if (!fs.existsSync(postsDir)) return [];
  const files = fs.readdirSync(postsDir).filter((file) => EXT_RE.test(file));
  const posts = files.map((file) =>
    parsePostFile(file, fs.readFileSync(path.join(postsDir, file), "utf8")),
  );
  return posts.sort((a, b) =>
    a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date),
  );
}

export function getPostBySlug(
  slug: string,
  postsDir: string = DEFAULT_POSTS_DIR,
): Post | null {
  return getAllPosts(postsDir).find((post) => post.slug === slug) ?? null;
}

/** 全部在用标签及文章数量（按数量降序，再按名称） */
export function getAllTags(
  postsDir: string = DEFAULT_POSTS_DIR,
): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts(postsDir)) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "zh-Hans-CN"));
}

/** 带指定标签的文章（已按日期降序） */
export function getPostsByTag(
  tag: string,
  postsDir: string = DEFAULT_POSTS_DIR,
): Post[] {
  return getAllPosts(postsDir).filter((post) => post.tags.includes(tag));
}

/** 从 Markdown/MDX 正文提取纯文本摘要（用于 meta description） */
export function getExcerpt(content: string, maxLength = 120): string {
  const plain = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*`_~\-|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return plain.length > maxLength ? `${plain.slice(0, maxLength)}…` : plain;
}
