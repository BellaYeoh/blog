// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ServicesView } from "@/components/services-view";
import type { Service } from "@/data/services";

afterEach(cleanup);

const services: Service[] = [
  { title: "AI 应用 MVP 开发", description: "快速交付可用的 AI 应用最小可行产品。" },
  { title: "独立站搭建", description: "搭建现代、快速、可维护的独立站点。" },
  { title: "技术咨询", description: "架构选型、性能优化与工程实践咨询。" },
];

describe("ServicesView 服务栏目", () => {
  it("TC-M05-04 渲染服务清单与可点击的 mailto 联系邮箱", () => {
    render(<ServicesView services={services} email="your-email@example.com" />);

    for (const service of services) {
      expect(screen.getByRole("heading", { level: 2, name: service.title })).toBeInTheDocument();
      expect(screen.getByText(service.description)).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: "your-email@example.com" })).toHaveAttribute(
      "href",
      "mailto:your-email@example.com",
    );
  });

  it("TC-M05-05 替换联系方式后渲染新的 mailto 链接", () => {
    render(<ServicesView services={services} email="hello@new-domain.dev" />);

    expect(screen.getByRole("link", { name: "hello@new-domain.dev" })).toHaveAttribute(
      "href",
      "mailto:hello@new-domain.dev",
    );
    expect(screen.queryByText("your-email@example.com")).not.toBeInTheDocument();
  });
});
