import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { Callout } from "@/components/callout";

const mdxComponents = { Callout };

/** 渲染 MDX 正文（RSC）；启用 GFM（表格、删除线等）与自定义组件 */
export function MdxContent({ source }: { source: string }) {
  return (
    <div className="mdx-content">
      <MDXRemote
        source={source}
        components={mdxComponents}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
      />
    </div>
  );
}
