// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ArticleCta } from "@/components/article-cta";
import { articleCta, type ArticleCtaData } from "@/data/cta";

afterEach(cleanup);

describe("ArticleCta 文章末尾 CTA", () => {
  it("TC-M05-06 渲染统一配置中的标题、文案与链接", () => {
    render(<ArticleCta cta={articleCta} />);

    const cta = screen.getByTestId("article-cta");
    expect(cta).toHaveTextContent("有合作或定制需求？");
    expect(cta).toHaveTextContent(articleCta.text);
    expect(screen.getByRole("link", { name: "查看合作方式" })).toHaveAttribute("href", "/services");
  });

  it("TC-M05-07 修改 CTA 文案配置后渲染新内容", () => {
    const nextCta: ArticleCtaData = {
      title: "需要类似的项目？",
      text: "欢迎聊聊你的想法。",
      linkLabel: "去联系我",
      href: "/services#contact",
    };
    render(<ArticleCta cta={nextCta} />);

    const cta = screen.getByTestId("article-cta");
    expect(cta).toHaveTextContent("需要类似的项目？");
    expect(cta).toHaveTextContent("欢迎聊聊你的想法。");
    expect(screen.getByRole("link", { name: "去联系我" })).toHaveAttribute(
      "href",
      "/services#contact",
    );
    expect(cta).not.toHaveTextContent("有合作或定制需求？");
  });
});
