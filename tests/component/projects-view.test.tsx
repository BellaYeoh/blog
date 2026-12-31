// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProjectsView } from "@/components/projects-view";
import type { Project } from "@/data/projects";

afterEach(cleanup);

const project: Project = {
  name: "AI 问答助手",
  description: "基于检索增强的个人知识库问答工具。",
  demoUrl: "https://demo.example.com",
  repoUrl: "https://github.com/example/qa-assistant",
  highlights: ["Next.js App Router", "流式输出"],
};

describe("ProjectsView 项目栏目", () => {
  it("TC-M05-01 渲染项目名称、简介、链接与技术要点", () => {
    render(<ProjectsView projects={[project]} />);

    expect(screen.getByRole("heading", { level: 2, name: "AI 问答助手" })).toBeInTheDocument();
    expect(screen.getByText("基于检索增强的个人知识库问答工具。")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "在线 Demo" })).toHaveAttribute(
      "href",
      "https://demo.example.com",
    );
    expect(screen.getByRole("link", { name: "代码仓库" })).toHaveAttribute(
      "href",
      "https://github.com/example/qa-assistant",
    );
    expect(screen.getByText("Next.js App Router")).toBeInTheDocument();
    expect(screen.getByText("流式输出")).toBeInTheDocument();
  });

  it("TC-M05-02 新增项目条目可渲染，可选链接缺省时不渲染", () => {
    const newProject: Project = {
      name: "新上线的项目",
      description: "只填了名称和简介。",
    };
    render(<ProjectsView projects={[project, newProject]} />);

    expect(screen.getByRole("heading", { level: 2, name: "新上线的项目" })).toBeInTheDocument();
    expect(screen.getByText("只填了名称和简介。")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(2);
    // 第一个项目有 2 个链接，第二个项目没有链接
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });

  it("TC-M05-03 无项目时显示「暂无项目」空状态", () => {
    render(<ProjectsView projects={[]} />);
    expect(screen.getByTestId("empty-state")).toHaveTextContent("暂无项目");
  });
});
