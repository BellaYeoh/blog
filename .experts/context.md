# 项目上下文 · AI 个人博客（BLOG）

> 状态：✅ 已生效（v0.7 · 2026-12-31 跟随 BLOG-LTP-001 v1.6 / BLOG-PLAN-001 v1.4 刷新）
> 绑定时间：2026-12-30 · 上次刷新：2026-12-31
> 这里是事实，不是经验——经验在 `roles/<角色>/project-notes.md`。每条事实标「怎么核实的」。

## §1 项目地图

| 简称 | 位置 | 分支 | 放什么 |
|---|---|---|---|
| 站点仓（博客） | `/Users/bellayeoh/Documents/study/blog`（远端 `https://github.com/BellaYeoh/blog.git`） | `main` | Next.js 16.5.3（App Router）+ TypeScript + Tailwind CSS 4 + MDX 博客站点（从零搭建、不用模板）；文章目录 `posts/`（已建，含首发文） |
| 文档区 | `/Users/bellayeoh/Documents/study/blog/docs` | 同上 | 长期计划 `docs/long-term/`、短期计划 `docs/plans/`、两本台账 |

- **代码位置简写**（写进台账与文档时用，相对工作区根）：`docs/` = 文档区 · `posts/` = 文章目录（已建） · `app/` = 页面与路由（已建） · `lib/` = 通用逻辑（已建：`posts.ts` / `mdx.tsx` / `giscus.ts`） · `components/` = 组件（已建） · `data/` = 站点配置数据（已建：`site.ts` / `projects.ts`；原 `services.ts` / `cta.ts` 随商业内容撤除已删除） · `scripts/` = 集成 / E2E 校验脚本（已建） · `tests/` = 单元与组件测试（已建）
- **共享文件清单**：`package.json`、`next.config.ts`、`tsconfig.json`、`vitest.config.ts`、`app/layout.tsx`、`app/globals.css`、`lib/posts.ts`、`data/*.ts`
- **设计文档当前位置**：`docs/long-term/001-blog/BLOG-LTP-001-个人博客搭建.md`（v1.3，🔄 执行中）；短期计划 `docs/plans/20261230-m1-首版上线/BLOG-PLAN-001-M1首版上线.md`（v1.1，🔄 执行中）
- 核实方式：`ls` / `find`（2026-12-31）+ 用户告知（2026-12-30 答复：Next.js + MDX、不用开源模板、暂不接 AI；已撤回吉他/尤克里里专栏与元素，先做好基础壳子）

## §2 台账约定（提案默认值，待确认）

- **项目码**：`BLOG`（计划编号 `BLOG-PLAN-NNN`，长期计划 `BLOG-LTP-NNN`，专题码 `BLOG`）
- **工作流级台账**：`docs/工作流台账.md` —— §0 使用规则 · §1 工作流进度表 · §2 散项登记（`P-YYYYMMDD-NN` 待拍板、`BG-…` 文档欠账）· §3 已关闭 / 归档 · §4 文档版本锚表
- **任务级台账**：`docs/任务台账.md` —— §0 状态机与编号规则 · §1 文档锚表 · §2 未完成事项 · §3 修订记录
- **任务编号**：`T-YYYYMMDD-NN`，永不复用。取号：`grep -hoE "T-[0-9]{8}-[0-9]+" docs/任务台账.md docs/archive/*.md 2>/dev/null | sort -u | tail -3`
- **锚表有两份**：`docs/工作流台账.md` §4 与 `docs/任务台账.md` §1，改一处同步另一处
- **计划目录**：长期 `docs/long-term/<NNN-主题>/`；短期 `docs/plans/YYYYMMDD-主题/`；分流单放长期计划目录
- **归档区**：`docs/archive/`（已建目录，尚未归档任何文件）
- 核实方式：`ls`（2026-12-30 目录与文件已创建）

## §3 测试环境

工程已初始化（2026-12-31）：Next.js 16.5.3（App Router）+ TypeScript + Tailwind CSS 4 + Vitest 5.1.2 + Playwright 1.66.1。以下命令均已本机实测（2026-12-31）；**基线：仓库已 git init 并推送 GitHub `main`（首个提交 `387cb1b`）；后续提交与 push 由用户发起或授权后执行**。

| 层 | 落点 | 框架 | 命令 | 本机能不能跑（2026-12-31 实测） |
|---|---|---|---|---|
| 构建 | 仓库根 | Next.js 16.5.3 | `npm install && npm run build` | ✅ 可跑：退出码 0，12 个静态页预渲染（`cacheComponents` 已关闭，见 BLOG-PLAN-001 D10） |
| 开发 | 仓库根 | Next.js dev（Turbopack） | `npm run dev` | ✅ 可跑：首页 HTTP 200 |
| 单元 | `tests/unit/` | Vitest 5.1.2（node） | `npm test` | ✅ 可跑：7 文件 25 用例通过，约 1s（2026-12-31 去商业化后复测） |
| 组件 | `tests/component/` | Vitest + jsdom + Testing Library | `npm test` | ✅ 可跑（与单元同命令，`// @vitest-environment jsdom`） |
| 集成 | `scripts/verify-site.mjs` | `next start` + fetch 断言 | `npm run test:site`（需先 build） | ✅ 可跑：15/15 通过（V-01~V-14） |
| 端到端 | `scripts/e2e-responsive.mjs` | Playwright 1.66.1（chromium 1260） | `npm run test:e2e`（需先 build；首次 `npx playwright install chromium`） | ✅ 可跑：6/6 通过（375px / 1280px × 首页/详情/Projects） |
| Lint | 仓库根 | ESLint 10 + eslint-config-next | `npm run lint` | ✅ 可跑：退出码 0 |
| 部署后验证 | Vercel 线上 | — | 见 `expert-ops` / 部署说明 §五 | 未运行；等用户提供 GitHub / Vercel / 域名配置（BLOG-PLAN-001 M08） |

- **本机工具链**（2026-12-31 实测）：node v24.14.0 · npm 11.9.0 · git 2.50.1（Apple Git-155）· Playwright Chromium 1260
- **门禁口径**：命令退出码 0 且输出中有目标测试通过行（不加静默开关）；环境缺场不等于通过；测试跑不了不标绿
- **不可测层（现阶段判断）**：Vercel 自动部署（AC-14-1/14-2）与自定义域名 HTTPS（AC-17-1/17-2）— 归口部署后验证 · giscus 评论发表（AC-13-2，需 GitHub 登录）— 归口人工验证 · 首版无 AI 调用（REQ-07/08/09 暂缓）
- 核实方式：命令实测（2026-12-31）；`.next` 构建产物与 `npm run test:site` / `npm run test:e2e` 实测输出

## §4 事实源对照

| 要核对的 | 事实源 | 别当事实源的 |
|---|---|---|
| 需求 / 规格 | `docs/long-term/001-blog/BLOG-LTP-001-个人博客搭建.md`（v1.3 执行中） | 用户附件指南（仅需求来源，不是生效规格） |
| 页面与文章路由 | `app/` 源码（已建） | 计划里的页面清单 |
| 文章内容 | `posts/` 目录（已建，含首发文 `how-i-built-this-ai-blog.mdx`） | — |
| 文档版本 | `docs/任务台账.md` §1 文档锚表 | README / 记忆 |
| 部署配置 / 环境变量 | Vercel 项目设置（待建，未部署）+ 仓库 `.env.example` | 计划里的配置清单 |

- 核实方式：读文件 + `find`（2026-12-31）

## §5 范本

暂无存量范本（新项目）。计划与规格照库内模板写：`plan-lifecycle/references/sdd-plan-template.md`、`long-term-doc-lifecycle/references/triage-and-long-term-plan.md`、`long-term-doc-lifecycle/references/spec-format.md`。

## 变更记录

| 日期 | 改了什么 | 触发 |
|---|---|---|
| 2026-12-30 | 初版（草建，项目码与目录为提案默认值） | 首次绑定 |
| 2026-12-30 | 跟随 BLOG-LTP-001 v1.1：文档改名并迁至 `docs/long-term/001-blog/`；范围（含栏目页、无 AI）、部署（账号域名已有）、路线（从零 Next.js + MDX）已由用户确认 | BLOG-LTP-001 v1.1 |
| 2026-12-30 | 跟随 BLOG-LTP-001 v1.2：去掉吉他/尤克里里专栏与元素（REQ-BLOG-19 作废，编号不回收），视觉方向改为先做好基础壳子、酷炫元素后续评估 | BLOG-LTP-001 v1.2 |
| 2026-12-31 | 工程已初始化并实测：§1 地图/共享文件/代码位置刷新；§3 测试环境回填真实命令与实测结果（test 29/29 · build 0 · test:site 15/15 · test:e2e 6/6 · lint 0 · dev 200） | BLOG-PLAN-001 v1.1（M01~M07 完成本机验证） |
| 2026-12-31 | 用户授权上传代码：`git init` → 提交 `387cb1b` → push `origin main`（`https://github.com/BellaYeoh/blog.git`）；§1 地图与 §3 基线刷新 | 用户「可以上传代码了」 |
| 2026-12-31 | 去掉商业相关内容（LTP-001 v1.4 / PLAN-001 v1.2）：删除 `/services`、文章 CTA 及相关组件/数据/测试；§1 代码地图刷新（data 仅 `site.ts`/`projects.ts`）；§3 测试数 7 文件 25 用例 | 用户「先把商业相关的内容去掉」（Vercel Hobby 非商业用途） |
| 2026-12-31 | REQ-BLOG-17 改用 Vercel 默认域名 HTTPS 验收（LTP-001 v1.5 / PLAN-001 v1.3）；`data/site.ts` 的站点 URL 增加 `VERCEL_PROJECT_PRODUCTION_URL` 兜底（未设 `NEXT_PUBLIC_SITE_URL` 时 sitemap/og 指向默认域名），新增单测 `tests/unit/site.test.ts`（TC-M01-06）；§3 测试数 8 文件 29 用例 | 用户「改用 Vercel 默认域名 HTTPS 验收」 |
| 2026-12-31 | GitHub 仓库已转 Public、Discussions 已启用（`has_discussions: true`，默认分类 General / Announcements / Q&A / Ideas / Polls / Show and tell）；giscus `repoId=R_kgDOWokOAA` 已查得，`categoryId` 需经 giscus.app 或 GraphQL 获取（REST 不暴露分类列表）；剩余：装 giscus App + Vercel 配 4 个变量 + Redeploy → 验证 AC-13-2 | 用户「settings 中的 discussions 已勾选」 |
| 2026-12-31 | 站点已上线 Vercel 默认域名 `https://blog-beta-ten-2gq7ipyfl6.vercel.app`（线上验证 AC-14-1 ✅、AC-17-1 ✅：首页 200、og:url 与 sitemap 指向默认域名、内容对应最新提交 `c7c541e`）；GitHub 仓库已转 Public，但 Discussions 未启用（`has_discussions: false`），giscus 待开启 Discussions + 配 4 个变量后验证 AC-13-2；本机到 `*.vercel.app` 链路超时（网络限制） | 用户告知上线地址并询问 giscus 变量 |
