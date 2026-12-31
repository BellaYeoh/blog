import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getExcerpt, getPostBySlug } from "@/lib/posts";
import { MdxContent } from "@/lib/mdx";
import { TagBadge } from "@/components/tag-badge";
import { ArticleCta } from "@/components/article-cta";
import { GiscusComments } from "@/components/giscus-comments";
import { articleCta } from "@/data/cta";

type PostPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "文章不存在" };
  }
  const description = post.summary ?? getExcerpt(post.content);
  const url = `/posts/${post.slug}`;
  return {
    title: post.title,
    description,
    openGraph: {
      title: post.title,
      description,
      url,
      type: "article",
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="min-w-0">
      <header className="mb-8">
        <h1 className="break-words text-3xl leading-tight font-bold tracking-tight">
          {post.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-neutral-500">
          <time dateTime={post.date}>{post.date}</time>
          {post.tags.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
      </header>
      <MdxContent source={post.content} />
      <ArticleCta cta={articleCta} />
      <GiscusComments />
    </article>
  );
}
