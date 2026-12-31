// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PostList } from "@/components/post-list";
import type { PostMeta } from "@/lib/posts";

afterEach(cleanup);

const posts: PostMeta[] = [
  {
    slug: "newer-post",
    title: "较新的文章",
    date: "2026-12-30",
    tags: ["深度技术复盘"],
    summary: "这是较新文章的摘要。",
  },
  {
    slug: "older-post",
    title: "较早的文章",
    date: "2026-12-01",
    tags: ["独立观点与测评", "深度技术复盘"],
  },
];

describe("PostList 文章列表", () => {
  it("TC-M03-01 渲染文章标题、日期、标签与摘要，链接指向文章页与标签页", () => {
    render(<PostList posts={posts} />);

    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings).toEqual(["较新的文章", "较早的文章"]);

    expect(screen.getByRole("link", { name: "较新的文章" })).toHaveAttribute(
      "href",
      "/posts/newer-post",
    );
    expect(screen.getByRole("link", { name: "较早的文章" })).toHaveAttribute(
      "href",
      "/posts/older-post",
    );
    expect(screen.getByText("2026-12-30")).toBeInTheDocument();
    expect(screen.getByText("2026-12-01")).toBeInTheDocument();
    expect(screen.getByText("这是较新文章的摘要。")).toBeInTheDocument();

    const reviewLinks = screen.getAllByRole("link", { name: "深度技术复盘" });
    expect(reviewLinks).toHaveLength(2);
    for (const link of reviewLinks) {
      expect(link).toHaveAttribute("href", `/tags/${encodeURIComponent("深度技术复盘")}`);
    }
    expect(screen.getByRole("link", { name: "独立观点与测评" })).toHaveAttribute(
      "href",
      `/tags/${encodeURIComponent("独立观点与测评")}`,
    );
  });

  it("TC-M03-02 空列表显示「暂无文章」空状态", () => {
    render(<PostList posts={[]} />);
    expect(screen.getByTestId("empty-state")).toHaveTextContent("暂无文章");
  });

  it("TC-M03-02 支持自定义空状态文案（标签页使用）", () => {
    render(<PostList posts={[]} emptyText="该标签下暂无文章" />);
    expect(screen.getByTestId("empty-state")).toHaveTextContent("该标签下暂无文章");
  });
});
