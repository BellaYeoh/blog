// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@giscus/react", () => ({
  default: (props: Record<string, unknown>) => (
    <div
      data-testid="giscus-mock"
      data-repo={String(props.repo)}
      data-repo-id={String(props.repoId)}
      data-category={String(props.category)}
      data-category-id={String(props.categoryId)}
      data-mapping={String(props.mapping)}
      data-lang={String(props.lang)}
    />
  ),
}));

import { GiscusComments } from "@/components/giscus-comments";

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe("GiscusComments 评论区", () => {
  it("TC-M06-01 配置齐全时渲染评论区与 Giscus 组件参数", () => {
    render(
      <GiscusComments
        config={{
          repo: "owner/repo",
          repoId: "R_123",
          category: "Comments",
          categoryId: "DIC_456",
        }}
      />,
    );

    expect(screen.getByTestId("comments")).toHaveAttribute("aria-label", "评论区");
    const giscus = screen.getByTestId("giscus-mock");
    expect(giscus).toHaveAttribute("data-repo", "owner/repo");
    expect(giscus).toHaveAttribute("data-repo-id", "R_123");
    expect(giscus).toHaveAttribute("data-category", "Comments");
    expect(giscus).toHaveAttribute("data-category-id", "DIC_456");
    expect(giscus).toHaveAttribute("data-mapping", "pathname");
    expect(giscus).toHaveAttribute("data-lang", "zh-CN");
  });

  it("TC-M06-03 显式传入 null 配置时不渲染评论区", () => {
    const { container } = render(<GiscusComments config={null} />);
    expect(container.innerHTML).toBe("");
    expect(screen.queryByTestId("comments")).not.toBeInTheDocument();
    expect(screen.queryByTestId("giscus-mock")).not.toBeInTheDocument();
  });

  it("TC-M06-03 环境变量未配置时不渲染评论区且不报错", () => {
    vi.stubEnv("NEXT_PUBLIC_GISCUS_REPO", "");
    vi.stubEnv("NEXT_PUBLIC_GISCUS_REPO_ID", "");
    vi.stubEnv("NEXT_PUBLIC_GISCUS_CATEGORY", "");
    vi.stubEnv("NEXT_PUBLIC_GISCUS_CATEGORY_ID", "");

    const { container } = render(<GiscusComments />);
    expect(container.innerHTML).toBe("");
    expect(screen.queryByTestId("comments")).not.toBeInTheDocument();
  });
});
