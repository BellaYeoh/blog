import Link from "next/link";

export type TagCount = { tag: string; count: number };

/** 标签总览：列出全部在用标签及各自文章数量（AC-BLOG-04-3） */
export function TagsView({ tags }: { tags: TagCount[] }) {
  if (tags.length === 0) {
    return (
      <p data-testid="empty-state" className="py-12 text-center text-neutral-500">
        暂无标签
      </p>
    );
  }

  return (
    <ul className="flex flex-wrap gap-3">
      {tags.map(({ tag, count }) => (
        <li key={tag}>
          <Link
            href={`/tags/${encodeURIComponent(tag)}`}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5 text-sm text-neutral-800 hover:border-neutral-400"
          >
            <span>{tag}</span>
            <span className="text-xs text-neutral-500">{`${count} 篇`}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
