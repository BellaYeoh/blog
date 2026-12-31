import Link from "next/link";
import type { ArticleCtaData } from "@/data/cta";

/** 文章正文结束后的 CTA 区块（AC-BLOG-12-1），文案与链接来自统一配置 */
export function ArticleCta({ cta }: { cta: ArticleCtaData }) {
  return (
    <aside
      data-testid="article-cta"
      className="mt-12 rounded-lg border border-neutral-200 bg-neutral-50 p-5"
    >
      <p className="font-semibold">{cta.title}</p>
      <p className="mt-1 text-sm leading-6 text-neutral-700">{cta.text}</p>
      <Link href={cta.href} className="mt-3 inline-block text-sm font-medium underline">
        {cta.linkLabel}
      </Link>
    </aside>
  );
}
