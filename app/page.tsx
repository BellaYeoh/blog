import { getAllPosts } from "@/lib/posts";
import { PostList } from "@/components/post-list";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <div>
      <section className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">{siteConfig.name}</h1>
        <p className="mt-2 leading-7 text-neutral-600">{siteConfig.description}</p>
      </section>
      <PostList posts={posts} />
    </div>
  );
}
