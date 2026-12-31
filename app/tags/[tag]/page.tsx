import type { Metadata } from "next";
import { getAllTags, getPostsByTag } from "@/lib/posts";
import { PostList } from "@/components/post-list";

type TagPageProps = { params: Promise<{ tag: string }> };

function decodeTag(tag: string): string {
  try {
    return decodeURIComponent(tag);
  } catch {
    return tag;
  }
}

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const tagName = decodeTag(tag);
  return {
    title: `标签：${tagName}`,
    description: `标签「${tagName}」下的全部文章。`,
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const tagName = decodeTag(tag);
  const posts = getPostsByTag(tagName);

  return (
    <div>
      <h1 className="mb-6 break-words text-2xl font-bold tracking-tight">标签：{tagName}</h1>
      <PostList posts={posts} emptyText="该标签下暂无文章" />
    </div>
  );
}
