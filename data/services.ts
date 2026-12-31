import { siteConfig } from "@/data/site";

export type Service = {
  title: string;
  description: string;
};

/**
 * Services / Hire Me 栏目数据（C-05 站点素材待用户提供，可调整）。
 * 默认 3 项服务取自需求来源指南 §三.2；联系邮箱见 data/site.ts（占位）。
 */
export const services: Service[] = [
  {
    title: "AI 应用 MVP 开发",
    description: "从需求梳理到上线，快速交付可用的 AI 应用最小可行产品。",
  },
  {
    title: "独立站搭建",
    description: "为个人或团队搭建现代、快速、可维护的独立站点。",
  },
  {
    title: "技术咨询",
    description: "架构选型、性能优化与工程实践咨询。",
  },
];

export const contactEmail: string = siteConfig.email;
