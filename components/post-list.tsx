import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { TagBadge } from "@/components/tag-badge";

/**
 * 文章列表（首页与标签页共用）。
 * 空列表显示空状态文案（AC-BLOG-02-2）。
 */
export function PostList({
  posts,
  emptyText = "暂无文章",
}: {
  posts: PostMeta[];
  emptyText?: string;
}) {
  if (posts.length === 0) {
    return (
      <p data-testid="empty-state" className="py-12 text-center text-neutral-500">
        {emptyText}
      </p>
    );
  }

  return (
    <ul className="divide-y divide-neutral-200">
      {posts.map((post) => (
        <li key={post.slug} className="py-5">
          <article className="min-w-0">
            <h2 className="break-words text-lg font-semibold leading-snug">
              <Link href={`/posts/${post.slug}`} className="hover:underline">
                {post.title}
              </Link>
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-neutral-500">
              <time dateTime={post.date}>{post.date}</time>
              {post.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
            </div>
            {post.summary ? (
              <p className="mt-2 break-words text-sm leading-6 text-neutral-600">{post.summary}</p>
            ) : null}
          </article>
        </li>
      ))}
    </ul>
  );
}
