export type Project = {
  name: string;
  description: string;
  demoUrl?: string;
  repoUrl?: string;
  highlights?: string[];
};

/**
 * Projects 栏目数据（C-05 站点素材待用户提供）。
 * 缺省为空数组 → Projects 页显示空状态（AC-BLOG-10-3）。
 * 新增条目示例：
 * { name: "项目名", description: "一句话简介", demoUrl: "https://...", repoUrl: "https://...", highlights: ["技术要点"] }
 */
export const projects: Project[] = [];
