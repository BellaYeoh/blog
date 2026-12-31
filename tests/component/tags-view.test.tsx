// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TagsView } from "@/components/tags-view";

afterEach(cleanup);

const tags = [
  { tag: "深度技术复盘", count: 2 },
  { tag: "独立观点与测评", count: 1 },
];

describe("TagsView 标签总览", () => {
  it("TC-M03-08 列出每个标签及其文章数量", () => {
    render(<TagsView tags={tags} />);
    expect(screen.getByText("深度技术复盘")).toBeInTheDocument();
    expect(screen.getByText("2 篇")).toBeInTheDocument();
    expect(screen.getByText("独立观点与测评")).toBeInTheDocument();
    expect(screen.getByText("1 篇")).toBeInTheDocument();
  });

  it("TC-M03-07 每个标签链接指向编码后的 /tags/<tag> 路由", () => {
    render(<TagsView tags={tags} />);
    expect(screen.getByRole("link", { name: /深度技术复盘/ })).toHaveAttribute(
      "href",
      `/tags/${encodeURIComponent("深度技术复盘")}`,
    );
    expect(screen.getByRole("link", { name: /独立观点与测评/ })).toHaveAttribute(
      "href",
      `/tags/${encodeURIComponent("独立观点与测评")}`,
    );
  });

  it("无标签时显示「暂无标签」空状态", () => {
    render(<TagsView tags={[]} />);
    expect(screen.getByTestId("empty-state")).toHaveTextContent("暂无标签");
  });
});
