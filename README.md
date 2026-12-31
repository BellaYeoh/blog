# 我的博客

个人博客站点：Next.js 16（App Router）+ TypeScript + Tailwind CSS 4 + MDX，从零搭建。文章以 Markdown/MDX 放在仓库 `posts/` 下，`git push` 到 `main` 后由 Vercel 自动构建上线。

> 站点名、作者、项目清单当前为占位值（`data/*.ts`），上线前替换为真实素材。
> 站点不含商业转化内容（无 Services / Hire Me 栏目与文章末尾 CTA，2026-12-31 决定），保持个人非商业用途。

## 常用命令

| 命令 | 说明 |
|---|---|
| `npm run dev` | 启动本地开发（http://localhost:3000） |
| `npm run build` | 生产构建（读取 `posts/` 并静态预渲染全部页面） |
| `npm run start` | 启动生产服务（需先 build） |
| `npm run lint` | ESLint 检查 |
| `npm test` | Vitest 单元 + 组件测试（`tests/unit`、`tests/component`） |
| `npm run test:site` | 集成校验（先 build；拉起 `next start`，断言 V-01~V-14） |
| `npm run test:e2e` | Playwright 响应式校验（先 build；375px / 1280px × 首页/详情/Projects；首次需 `npx playwright install chromium`） |

## 写文章

在 `posts/` 下新建 `<slug>.md` 或 `<slug>.mdx`（slug = 文件名去扩展名）。frontmatter：

```md
---
title: "文章标题"          # 必填，非空
date: "2026-12-30"         # 必填，YYYY-MM-DD
tags: ["深度技术复盘"]      # 可选
summary: "一句话摘要"       # 可选（缺省时用正文前 120 字生成 description）
---
```

- `title` / `date` 缺失或非法时构建会失败，报错形如 `Invalid frontmatter in <文件名>: missing required field "title"`。
- MDX 支持 GFM（表格、删除线等）；内置自定义组件 `<Callout type="tip" title="…">…</Callout>`。
- 图片放 `public/images/`，正文用 `/images/xxx.svg` 引用。

## 站点配置（改内容不改代码）

| 文件 | 内容 |
|---|---|
| `data/site.ts` | 站点名、作者、描述、站点 URL（`NEXT_PUBLIC_SITE_URL`） |
| `data/projects.ts` | Projects 栏目条目（空数组时 `/projects` 显示「暂无项目」） |

改完 `data/*.ts` 需重新构建（`npm run build` 或 push 后由 Vercel 构建）生效。

## 页面路由

`/` 首页文章列表 · `/posts/[slug]` 文章详情 · `/tags` 标签总览 · `/tags/[tag]` 标签筛选 · `/projects` · `/sitemap.xml` · `/robots.txt` · 404 页。

## 环境变量

见 `.env.example`（只列变量名，无值）；本地可复制为 `.env.local`（已 gitignore），线上在 Vercel 项目 Settings → Environment Variables 配置：

| 变量 | 说明 |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | 站点基础 URL，如 `https://your-project.vercel.app`（影响 metadataBase / sitemap / robots / og:url；**不填会自动回退到 Vercel 默认域名** `VERCEL_PROJECT_PRODUCTION_URL`，本地默认 `http://localhost:3000`） |
| `NEXT_PUBLIC_GISCUS_REPO` 等 4 项 | giscus 评论区配置；任一项缺失则文章页不渲染评论区 |

## 部署

GitHub 公开仓库（`main`）→ Vercel 导入仓库自动部署 → 自定义域名（HTTPS 由 Vercel 自动签发）→ 可选 giscus（GitHub Discussions）。完整清单与上线后验证步骤见 `docs/plans/20261230-m1-首版上线/BLOG-PLAN-001-部署说明.md`。

## 文档

- 需求规格：`docs/long-term/001-blog/BLOG-LTP-001-个人博客搭建.md`
- 实施计划：`docs/plans/20261230-m1-首版上线/BLOG-PLAN-001-M1首版上线.md`
- 部署说明：`docs/plans/20261230-m1-首版上线/BLOG-PLAN-001-部署说明.md`
- 两本台账：`docs/工作流台账.md`、`docs/任务台账.md`
