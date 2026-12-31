"use client";

import Giscus from "@giscus/react";
import { getGiscusConfig, type GiscusConfig } from "@/lib/giscus";

/**
 * giscus 评论区（基于 GitHub Discussions）。
 * 配置缺失时返回 null（不渲染评论区，页面不报错 —— AC-BLOG-13-3）。
 */
export function GiscusComments({ config }: { config?: GiscusConfig | null }) {
  const resolved = config === undefined ? getGiscusConfig() : config;
  if (!resolved) return null;

  return (
    <section
      aria-label="评论区"
      data-testid="comments"
      className="mt-12 border-t border-neutral-200 pt-8"
    >
      <Giscus
        repo={resolved.repo as `${string}/${string}`}
        repoId={resolved.repoId}
        category={resolved.category}
        categoryId={resolved.categoryId}
        mapping="pathname"
        strict="0"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        theme="preferred"
        lang="zh-CN"
        loading="lazy"
      />
    </section>
  );
}
