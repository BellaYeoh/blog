import type { ReactNode } from "react";

/** MDX 自定义组件：文章内提示块（AC-BLOG-01-2 的自定义组件渲染示例） */
export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: "info" | "tip" | "warn";
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside
      data-callout={type}
      className="my-6 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm leading-6"
    >
      {title ? <p className="mb-1 font-semibold">{title}</p> : null}
      <div className="callout-body">{children}</div>
    </aside>
  );
}
