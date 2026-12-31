import type { Metadata } from "next";
import { getAllTags } from "@/lib/posts";
import { TagsView } from "@/components/tags-view";

export const metadata: Metadata = {
  title: "标签",
  description: "按标签浏览全部文章。",
};

export default function TagsPage() {
  const tags = getAllTags();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold tracking-tight">标签</h1>
      <TagsView tags={tags} />
    </div>
  );
}
