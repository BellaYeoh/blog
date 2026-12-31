import Link from "next/link";

export function TagBadge({ tag }: { tag: string }) {
  return (
    <Link
      href={`/tags/${encodeURIComponent(tag)}`}
      className="inline-block rounded-full border border-neutral-200 px-2.5 py-0.5 text-xs text-neutral-600 hover:border-neutral-400 hover:text-neutral-900"
    >
      {tag}
    </Link>
  );
}
