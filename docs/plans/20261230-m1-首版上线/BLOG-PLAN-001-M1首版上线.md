# BLOG-PLAN-001 · M1 首版上线

> 编号：BLOG-PLAN-001（永不复用）
> 版本：v1.5（2026-12-31）
> 状态：🔄 执行中
> 性质：实施计划
> 来源：`BLOG-LTP-001` v1.3 §四 里程碑 M1（2026-12-30 用户「确认，按 v1.2 立项开工」已确认）
> 前置：C-05 站点素材（缺失先用占位，不阻塞开发）；上线（M08）需用户提供 Vercel 项目配置（GitHub 仓库已就绪；自定义域名非必需，默认用 Vercel 默认域名）——见 [部署说明](./BLOG-PLAN-001-部署说明.md) §〇（U1~U7）
> 规格基线：`BLOG-LTP-001` v1.6 §二（REQ-BLOG-01~06、10、13~18；AC-BLOG-01-1~3、02-1~2、03-1~3、04-1~3、05-1~3、06-1~2、10-1~3、13-1~3、14-1~2、15-1~3、16-1~2、17-1~2、18-1）
> 验证环境：Node v24.14.0 + npm 11.9.0（本机）；Vitest 5.1.2（jsdom 组件 / node 单元）· `next build` + `next start` 集成校验（`scripts/verify-site.mjs`）· Playwright 1.66.1（chromium 1260）响应式校验（`scripts/e2e-responsive.mjs`）；部署后验证归口 Ops
> 关联文档：[BLOG-LTP-001](../../long-term/001-blog/BLOG-LTP-001-个人博客搭建.md) · [部署说明](./BLOG-PLAN-001-部署说明.md) · [工作流台账](../../工作流台账.md) · [任务台账](../../任务台账.md)

---

## 〇、结论速览

- 把 `BLOG-LTP-001` M1 首版上线落成 8 个任务模块（M01~M08）：工程基线 → 内容层 → 博客核心页面 → SEO/响应式 → Projects 栏目 → giscus → 首发文 → 上线。
- 技术路线：从零 Next.js 16（App Router）+ TypeScript + Tailwind CSS 4 + MDX（`next-mdx-remote` + `gray-matter` + `remark-gfm`），无数据库、不接 AI；部署走 GitHub → Vercel，HTTPS 用 Vercel 默认域名（自有域名后续可选）。
- 本批（M01~M07）本机可完成并验证；M08（自动部署、HTTPS）需要用户提供 Vercel 项目配置后在线上验证（清单见部署说明 §〇 U1~U7）。
- 站点文案（站点名、作者、邮箱、项目/服务清单）先用占位，待 C-05 补齐后替换。
- **2026-12-31 批次 A（M01~M07）完成本机实现与验证**：`npm test` 9 文件 29 用例通过 · `npm run build` 退出码 0 · `npm run test:site` 15/15 · `npm run test:e2e` 6/6 · `npm run lint` 退出码 0 · `npm run dev` 首页 HTTP 200；M08 待用户提供配置（清单见部署说明 §〇 U1~U7）。
- **2026-12-31 v1.2（规格同步 LTP-001 v1.4）**：按用户决定去掉商业相关内容（Services / Hire Me 与文章末尾 CTA，REQ-BLOG-11/12 作废），M05 缩减为 Projects 栏目；删除相关页面 / 组件 / 数据 / 测试，复跑全绿（`npm test` 7 文件 25 用例 · `npm run build` 0 · `npm run test:site` 15/15（V-11 改为 `/services` 404、V-12 改为无商业 CTA）· `npm run test:e2e` 6/6 · `npm run lint` 0）。
- **2026-12-31 v1.3（规格同步 LTP-001 v1.5）**：按用户确认，REQ-BLOG-17 改用 Vercel 默认域名 HTTPS 验收（自有域名非必需）；`data/site.ts` 的站点 URL 增加 `VERCEL_PROJECT_PRODUCTION_URL` 兜底（默认域名上线时 sitemap / og:url 不再指向 localhost），新增单测 TC-M01-06；复跑全绿（`npm test` 8 文件 29 用例 · `npm run build` 0 · `npm run test:site` 15/15 · `npm run test:e2e` 6/6 · `npm run lint` 0）。
- **2026-12-31 v1.4（规格同步 LTP-001 v1.6）**：站点已上线 Vercel 默认域名 `blog-beta-ten-2gq7ipyfl6.vercel.app`——线上验证：首页 200 且导航为「首页 / 标签 / 项目」、`og:url` 与 `/sitemap.xml` 均指向默认域名（默认域名兜底生效）、线上内容对应最新提交 `c7c541e` → **AC-14-1 ✅、AC-17-1 ✅**；AC-14-2 / AC-17-2 / AC-13-2 仍待验。

## 一、背景与现状实测

- 基线：工作区 `/Users/bellayeoh/Documents/study/blog` **空仓**（2026-12-30 `ls`、`git rev-parse --is-inside-work-tree` 实测：非 git 仓库、无代码提交）。本机 node v24.14.0 · npm 11.9.0 · git 2.50.1。
- 已有文档：`BLOG-LTP-001` v1.3（🔄 执行中）、两本台账、`.experts/` 项目绑定（v0.3）。
- npm registry 可达（`npm ping` PONG 503ms）；`next@16.5.3`、`next-mdx-remote@6.0.0`、`vitest@5.1.2` 可安装；本机 `~/Library/Caches/ms-playwright` 已有 chromium。
- 核实方式：`ls` / `git rev-parse` / `node -v` / `npm ping` / `npm view` 实测（2026-12-30）。

## 二、规格基线

### 2.1 引用的规格条目（来自 `BLOG-LTP-001` v1.3 §二，不复制陈述）

| REQ | 优先级 | 涉及 AC | 任务模块 |
|---|---|---|---|
| REQ-BLOG-01 内容源与 MDX 渲染 | P0 | AC-01-1、01-2、01-3 | M02 |
| REQ-BLOG-02 首页文章列表 | P0 | AC-02-1、02-2 | M03 |
| REQ-BLOG-03 文章详情页 | P0 | AC-03-1、03-2、03-3 | M03 |
| REQ-BLOG-04 标签与专栏浏览 | P0 | AC-04-1、04-2、04-3 | M03 |
| REQ-BLOG-05 SEO / sitemap / robots | P0 | AC-05-1、05-2、05-3 | M04 |
| REQ-BLOG-06 响应式 | P0 | AC-06-1、06-2 | M04 |
| REQ-BLOG-10 Projects 栏目 | P0 | AC-10-1、10-2、10-3 | M05 |
| REQ-BLOG-13 giscus 评论区 | P0 | AC-13-1、13-2、13-3 | M06 |
| REQ-BLOG-14 自动部署 | P0 | AC-14-1、14-2 | M08 |
| REQ-BLOG-15 本地工程基线 | P0 | AC-15-1、15-2、15-3 | M01 |
| REQ-BLOG-16 凭据与配置安全 | P0 | AC-16-1、16-2 | M01 |
| REQ-BLOG-17 HTTPS（Vercel 默认域名，自有域名后续可选） | P0 | AC-17-1、17-2 | M08 |
| REQ-BLOG-18 首发文章 | P0 | AC-18-1 | M07 |

合计 13 条 REQ / 32 条 AC。REQ-BLOG-07/08/09 为 ⏸ 暂缓的 AI 能力、REQ-BLOG-11/12/19 已作废，均不在本计划范围。

### 2.2 增量规格

无（本计划不新增 REQ / AC；如执行中发现规格缺口，退 PM 走 `BLOG-LTP-001` 升版）。

## 三、技术设计

### 3.1 方案与取舍

| 备选 | 说明 | 结论 |
|---|---|---|
| **A. Next.js App Router + 本地 MDX + 静态页**（选用） | Next.js 16 App Router + TS + Tailwind 4；`gray-matter` 解析 frontmatter，`next-mdx-remote/rsc` 渲染 MDX，`remark-gfm` 支持 GFM 表格；页面 SSG，客户端组件仅 giscus 与 Playwright 校验 | 用户确认的路线（从零、不用开源模板）；无数据库；Vercel 零配置部署 |
| B. `@next/mdx` / contentlayer 等 | 以文件约定构建 MDX 页面 / 内容层 | 不选：`@next/mdx` 难按 slug 动态读取与校验 frontmatter；contentlayer 维护弱 |
| C. 开源博客模板改造 | 基于 portfolio blog 模板 | 不选：用户明确不用开源模板 |

- **视觉方向**（LTP §三）：首版先把基础壳子做好——极简排版、清晰的信息结构、响应式；不做个人生活主题元素；酷炫元素后续评估。
- **测试方案**：Vitest 单元（`tests/unit`，node 环境）+ 组件（`tests/component`，jsdom + @testing-library/react）+ 集成校验脚本（`scripts/verify-site.mjs`：拉起 `next start` 后逐个路由断言）+ Playwright 响应式脚本（`scripts/e2e-responsive.mjs`，复用本机已缓存 chromium）。不引入重型 E2E 基础设施。
- **边界**：首版不接 AI / 大模型、无数据库、无登录；不设吉他/尤克里里专栏（LTP v1.2 决定）。

### 3.2 接口 / 数据 / 配置变更

**路由表**

| 路由 | 说明 | 数据源 |
|---|---|---|
| `/` | 首页文章列表（date 降序；空状态文案「暂无文章」） | `posts/`（`lib/posts.ts`） |
| `/posts/[slug]` | 文章详情：标题、日期、标签、MDX 正文、giscus 评论区 | `posts/<slug>.md(x)` |
| `/tags` | 标签总览（全部在用标签 + 文章数量） | `lib/posts.ts` 聚合 |
| `/tags/[tag]` | 该标签下的文章列表 | `lib/posts.ts` 过滤 |
| `/projects` | Projects 栏目（无数据时显示空状态） | `data/projects.ts` |
| `/sitemap.xml` | 站点地图：首页 + 全部文章 URL | `app/sitemap.ts` |
| `/robots.txt` | 允许抓取 + 指向 sitemap | `app/robots.ts` |
| 404（`not-found`） | 不存在的路径 / 文章 | `app/not-found.tsx` |

**内容契约（`posts/`）**

- 文件名 `<slug>.md` 或 `<slug>.mdx`；**slug = 文件名去扩展名**。
- frontmatter：`title`（必填非空 string）、`date`（必填 `YYYY-MM-DD`）、`tags`（可选 string[]，缺省 `[]`）、`summary`（可选）。
- 校验：`title` / `date` 缺失或非法 → 抛错 `Invalid frontmatter in <文件名>: missing required field "<字段名>"`，`next build` 失败（AC-01-3）。
- MDX 自定义组件：`<Callout type="tip">`（`components/callout.tsx`，同时注册进 MDX 组件表）。

**站点配置（`data/*.ts`，改内容不改代码）**

| 文件 | 内容 | 初始值（C-05 待替换） |
|---|---|---|
| `data/site.ts` | 站点名、作者、描述 | 占位：站点名「我的博客」、作者「站长」、描述一句 |
| `data/projects.ts` | 项目清单 `{name, description, demoUrl?, repoUrl?, highlights?}` | `[]`（空 → 显示空状态） |

**环境变量（`.env.example` 只列变量名，无真实值）**

| 变量 | 用途 | 必填 | 默认 |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | 站点基础 URL（metadataBase / sitemap / robots / og:url） | 生产建议填 | 缺省自动回退 Vercel 默认域名 `https://<project>.vercel.app`（读 `VERCEL_PROJECT_PRODUCTION_URL`），本地 `http://localhost:3000` |
| `NEXT_PUBLIC_GISCUS_REPO` | giscus 仓库 `owner/repo` | 否；缺任一 giscus 项则评论区不渲染（AC-13-3） | — |
| `NEXT_PUBLIC_GISCUS_REPO_ID` | giscus repo id | 同上 | — |
| `NEXT_PUBLIC_GISCUS_CATEGORY` | giscus 分类名 | 同上 | — |
| `NEXT_PUBLIC_GISCUS_CATEGORY_ID` | giscus category id | 同上 | — |

**依赖**：运行 `next` / `react` / `react-dom` / `gray-matter` / `next-mdx-remote` / `remark-gfm` / `@giscus/react`；开发 `typescript` / `tailwindcss` / `@tailwindcss/turbopack`（Tailwind 4 + Turbopack，无 postcss 配置） / `eslint` / `eslint-config-next` / `vitest` / `jsdom` / `@testing-library/react` / `@testing-library/dom` / `@testing-library/jest-dom` / `@vitejs/plugin-react` / `playwright`（chromium 1260，已安装）。

### 3.3 影响面与兼容

- 全新项目（greenfield）：无存量数据、无迁移、无兼容包袱；不涉及 SQL。
- 站点 URL / 域名由 `NEXT_PUBLIC_SITE_URL` 注入；本地默认 `http://localhost:3000`，线上在 Vercel 配为用户域名。

### 3.4 决策表

| # | 决策 | 结论 | 依据 |
|---|---|---|---|
| D1 | 路由结构 | `/posts/[slug]`、`/tags`、`/tags/[tag]`、`/projects` | AC-BLOG-03-1 等引用路径；语义直白（`/services` 随 REQ-BLOG-11 作废下线） |
| D2 | slug 规则 | 文件名去扩展名 | 简单可预期，AC-03-1 |
| D3 | frontmatter 校验 | 加载时严格校验 title/date，缺/非法即抛错（含文件名+字段名） | AC-01-3 |
| D4 | MDX 渲染 | `next-mdx-remote/rsc` + `remark-gfm` | 支持 GFM 表格/代码块（AC-03-3） |
| D5 | 配置化内容 | `data/*.ts` 静态数据模块（`site.ts`、`projects.ts`） | AC-10-2「改配置→重建生效」 |
| D6 | giscus 缺配置 | 任一 giscus 变量缺失 → 不渲染评论区 | AC-13-3 |
| D7 | 测试栈 | Vitest 单元/组件 + `scripts/verify-site.mjs` 集成 + Playwright 响应式 | 本机可跑，覆盖 36 条 AC 中可自动化的部分 |
| D8 | 404 页 | `app/not-found.tsx`，含返回首页链接 | AC-03-2 |
| D9 | 占位文案 | 站点名/项目清单先用占位；C-05 后替换 | 用户素材未全提供，不阻塞开发 |
| D10 | 渲染模式 | 关闭脚手架默认的 `cacheComponents` / `partialPrefetching`，全站静态 SSG（`generateStaticParams`，构建时读取 `posts/`） | 开启 `cacheComponents` 后 `SiteFooter` 的 `new Date()` 被判为不稳定值，`/_not-found` 预渲染失败（2026-12-31 实测）；本站不使用 `"use cache"` / PPR |
| D11 | 商业内容 | 首版不做 Services / Hire Me 与文章末尾 CTA（2026-12-31 用户决定，REQ-BLOG-11/12 作废，见 LTP-001 v1.4） | 保持个人非商业用途，符合 Vercel Hobby 计划 |
| D12 | 站点 URL 取值 | `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL`（Vercel 默认域名）→ `http://localhost:3000` | 无自定义域名也要保证 sitemap / robots / og:url 指向线上地址（2026-12-31 用户确认默认域名验收） |

## 四、任务模块表

| ID | 模块 | 规格引用 | 角色链 | 依赖 | 自验命令 | 状态 |
|---|---|---|---|---|---|---|
| M01 | 工程初始化与测试基线（含凭据与配置安全） | REQ-15、16；AC-15-1~3、16-1~2 | dev → qa → pm | — | `npm test` · `npm run build` | ✅ 已验收（2026-12-31 本机实测） |
| M02 | 内容层：文章读取 / 校验 / MDX 渲染 | REQ-01；AC-01-1~3 | dev → qa → pm | M01 | `npm test` · `npm run test:site` | ✅ 已验收（2026-12-31 本机实测） |
| M03 | 博客核心页面：首页 / 详情 / 标签 / 404 | REQ-02、03、04；AC-02-1~2、03-1~3、04-1~3 | dev → qa → pm | M02 | `npm test` · `npm run test:site` | ✅ 已验收（2026-12-31 本机实测） |
| M04 | SEO、sitemap、robots 与响应式壳子 | REQ-05、06；AC-05-1~3、06-1~2 | dev → qa → pm | M03 | `npm run test:site` · `npm run test:e2e` | ✅ 已验收（2026-12-31 本机实测） |
| M05 | Projects 栏目（配置化） | REQ-10；AC-10-1~3 | dev → qa → pm | M03 | `npm test` · `npm run test:site` | ✅ 已验收（2026-12-31 复测；v1.2 撤除 Services / CTA） |
| M06 | giscus 评论区 | REQ-13；AC-13-1~3 | dev → qa → pm | M03 | `npm test` · `npm run test:site` | ✅ 已验收（本机可测项；线上链路已通：Discussions #1 由 giscus[bot] 生成；AC-13-2 待补一条带正文的评论） |
| M07 | 首发文章 | REQ-18；AC-18-1 | dev → qa → pm | M02 | `npm run test:site` | ✅ 已验收（2026-12-31 本机实测） |
| M08 | 上线：自动部署与 HTTPS（Vercel 默认域名） | REQ-14、17；AC-14-1~2、17-1~2 | ops → pm | M01~M07 + 用户提供 Vercel 项目配置 | 部署后验证（见部署说明 §五） | 🔄 进行中（已上线；AC-14-1 / 17-1 已验；AC-13-2 差一条带正文的评论；AC-14-2 / 17-2 待验） |

### M01 · 工程初始化与测试基线

| 项 | 内容 |
|---|---|
| 规格引用 | REQ-BLOG-15/16；AC-BLOG-15-1、15-2、15-3、16-1、16-2 |
| 台账号 | T-20261230-01 |
| 角色链 | dev → qa → pm |
| 文件边界 | `package.json` · `package-lock.json` · `tsconfig.json` · `next.config.ts` · `eslint.config.mjs` · `vitest.config.ts` · `next-env.d.ts` · `.gitignore` · `.env.example` · `app/globals.css` · `app/icon.svg` · `tests/unit/security.test.ts` |
| 共享文件需求 | 无 |
| 测试先行 | `tests/unit/security.test.ts`：密钥扫描 + `.gitignore` / `.env.example` 断言；`npm test` 基线 1 条通过 |
| 自验命令 | `npm test`（退出码 0，≥1 用例通过）且 `npm run build`（退出码 0） |
| 依赖 | — |
| TDD 记录 | 2026-12-31 dev 自验：`npm test` 9 文件 29 用例通过；`npm run build` 退出码 0（12 个静态页预渲染）；`npm run dev` 首页 HTTP 200；`npm run lint` 退出码 0。踩坑与修复：① `@giscus/react` 的 `repo` 为 `` `${string}/${string}` `` 模板字面量类型，`giscus-comments.tsx` 加类型断言；② 脚手架默认 `cacheComponents: true` 使 `SiteFooter` 的 `new Date()` 在 `/_not-found` 预渲染报错，关闭 `cacheComponents` / `partialPrefetching`（见 D10）；③ `@types/node` 需 `^24` 才能与 vitest 5 的 peer 依赖共存 |
| 状态 | ✅ 已验收（2026-12-31 本机实测） |

### M02 · 内容层：文章读取 / 校验 / MDX 渲染

| 项 | 内容 |
|---|---|
| 规格引用 | REQ-BLOG-01；AC-BLOG-01-1、01-2、01-3 |
| 台账号 | T-20261230-02 |
| 角色链 | dev → qa → pm |
| 文件边界 | `lib/posts.ts` · `lib/mdx.tsx` · `components/callout.tsx` · `tests/unit/posts.test.ts` |
| 共享文件需求 | 无 |
| 测试先行 | `tests/unit/posts.test.ts`：排序、缺 title/date 抛错含文件名+字段名、slug 规则、`getPostBySlug`、标签聚合 |
| 自验命令 | `npm test` · `npm run test:site` |
| 依赖 | M01 |
| TDD 记录 | 2026-12-31 dev 自验：`tests/unit/posts.test.ts` TC-M02-01~03（读取 .md/.mdx 解析元数据、缺/非法 title·date 抛 `FrontmatterError` 含文件名+字段名）通过；verify-site V-03 确认 `<Callout>`、GFM 表格、代码块、图片、h2/h3 渲染 |
| 状态 | ✅ 已验收（2026-12-31 本机实测） |

### M03 · 博客核心页面：首页 / 详情 / 标签 / 404

| 项 | 内容 |
|---|---|
| 规格引用 | REQ-BLOG-02/03/04；AC-BLOG-02-1~2、03-1~3、04-1~3 |
| 台账号 | T-20261230-03 |
| 角色链 | dev → qa → pm |
| 文件边界 | `app/layout.tsx` · `app/page.tsx` · `app/posts/[slug]/page.tsx` · `app/tags/page.tsx` · `app/tags/[tag]/page.tsx` · `app/not-found.tsx` · `components/site-header.tsx` · `components/site-footer.tsx` · `components/post-list.tsx` · `components/tag-badge.tsx` · `components/tags-view.tsx` · `tests/component/post-list.test.tsx` · `tests/component/tags-view.test.tsx` |
| 共享文件需求 | `app/layout.tsx` 为全局布局（收口员串行改） |
| 测试先行 | `tests/component/post-list.test.tsx`、`tags-view.test.tsx`；集成脚本 V-01~V-04、V-08、V-09 |
| 自验命令 | `npm test` · `npm run test:site` |
| 依赖 | M02 |
| TDD 记录 | 2026-12-31 dev 自验：`post-list.test.tsx`（TC-M03-01/02）、`tags-view.test.tsx`（TC-M03-07/08）通过；verify-site V-01~V-04、V-08、V-09 通过。修复：V-08 因 React SSR 在文本与表达式间插入 `<!-- -->` 导致「1 篇」被拆开 → TagsView 改为单字符串输出 + verify-site 文本断言前剥离注释 |
| 状态 | ✅ 已验收（2026-12-31 本机实测） |

### M04 · SEO、sitemap、robots 与响应式壳子

| 项 | 内容 |
|---|---|
| 规格引用 | REQ-BLOG-05/06；AC-BLOG-05-1~3、06-1~2 |
| 台账号 | T-20261230-04 |
| 角色链 | dev → qa → pm |
| 文件边界 | `app/sitemap.ts` · `app/robots.ts` · `app/layout.tsx`（metadataBase，共享）· `scripts/next-server.mjs` · `scripts/e2e-responsive.mjs` |
| 共享文件需求 | `app/layout.tsx`（metadataBase / title template） |
| 测试先行 | 集成脚本 V-05（head 元数据）、V-06（sitemap）、V-07（robots）；Playwright E-01/E-02（375 / 1280 无横向滚动） |
| 自验命令 | `npm run test:site` · `npm run test:e2e` |
| 依赖 | M03 |
| TDD 记录 | 2026-12-31 dev 自验：verify-site V-05/V-06/V-07 通过；`e2e-responsive.mjs` E-01/E-02（375px、1280px × 首页/详情/Projects）6/6 通过（Playwright 1.66.1 需 `npx playwright install chromium` 补齐 chromium 1260） |
| 状态 | ✅ 已验收（2026-12-31 本机实测） |

### M05 · Projects 栏目（配置化）

| 项 | 内容 |
|---|---|
| 规格引用 | REQ-BLOG-10；AC-BLOG-10-1~3（v1.2 起不含原 REQ-BLOG-11/12：Services / Hire Me 与文章 CTA 已随 LTP-001 v1.4 作废） |
| 台账号 | T-20261230-05 |
| 角色链 | dev → qa → pm |
| 文件边界 | `data/projects.ts` · `app/projects/page.tsx` · `components/projects-view.tsx` · `tests/component/projects-view.test.tsx` |
| 共享文件需求 | 无 |
| 测试先行 | 组件测试 `projects-view.test.tsx`（TC-M05-01~03）；集成 V-10（`/projects` 空状态）；回归 V-11（`/services` 404）与 V-12（详情页无商业 CTA） |
| 自验命令 | `npm test` · `npm run test:site` |
| 依赖 | M03 |
| TDD 记录 | 2026-12-31 dev 自验：`projects-view.test.tsx`（TC-M05-01~03）通过；verify-site V-10 通过；配置化重建实测：临时改 `data/projects.ts` 新增项目 → 重新构建后 `/projects` 出现新条目（AC-10-2 PASS）→ 还原并重建基线。同日 v1.2 撤除 Services / Hire Me 与文章 CTA 后复跑全绿（`npm test` 25/25 · V-11 `/services` 404 · V-12 无商业 CTA） |
| 状态 | ✅ 已验收（2026-12-31 复测；v1.2 范围调整后） |

### M06 · giscus 评论区

| 项 | 内容 |
|---|---|
| 规格引用 | REQ-BLOG-13；AC-BLOG-13-1~3 |
| 台账号 | T-20261230-06 |
| 角色链 | dev → qa → pm |
| 文件边界 | `lib/giscus.ts` · `components/giscus-comments.tsx` · `tests/component/giscus-comments.test.tsx` |
| 共享文件需求 | `app/posts/[slug]/page.tsx` 挂评论区（收口员串行） |
| 测试先行 | 组件测试 C09/C10（mock `@giscus/react`）；集成 V-13 |
| 自验命令 | `npm test` · `npm run test:site` |
| 依赖 | M03 |
| TDD 记录 | 2026-12-31 dev 自验：`giscus-comments.test.tsx`（TC-M06-01 完整配置渲染参数、TC-M06-03 显式 null / 环境变量缺失时不渲染）通过；verify-site V-13 通过。TC-M06-02（GitHub 登录发表评论）属不可测层，待部署后人工验证 |
| 状态 | ✅ 已验收（本机可测项）；AC-13-2 待部署后验证 |

### M07 · 首发文章

| 项 | 内容 |
|---|---|
| 规格引用 | REQ-BLOG-18；AC-BLOG-18-1 |
| 台账号 | T-20261230-07 |
| 角色链 | dev → qa → pm |
| 文件边界 | `posts/how-i-built-this-ai-blog.mdx` · `public/images/blog-cover.svg` |
| 共享文件需求 | 无 |
| 测试先行 | 集成 V-01：首页出现首发文标题 + 「深度技术复盘」标签；V-02/V-03：详情页可读 |
| 自验命令 | `npm run test:site` |
| 依赖 | M02 |
| TDD 记录 | 2026-12-31 dev 自验：verify-site V-01/V-02/V-02b/V-03 通过（首页与详情页含首发文标题、日期、专属标签；正文含 h2/h3、代码块、表格、图片、Callout；不出现无关标签名） |
| 状态 | ✅ 已验收（2026-12-31 本机实测） |

### M08 · 上线：自动部署与 HTTPS（Vercel 默认域名）

| 项 | 内容 |
|---|---|
| 规格引用 | REQ-BLOG-14/17；AC-BLOG-14-1~2、17-1~2 |
| 台账号 | T-20261230-08 |
| 角色链 | ops → pm（部署后验证） |
| 文件边界 | `docs/plans/20261230-m1-首版上线/BLOG-PLAN-001-部署说明.md`（部署说明，由 Ops 维护） |
| 共享文件需求 | 无 |
| 测试先行 | 部署后验证：push 触发 Vercel 构建成功；构建失败保留旧版；`https://<project>.vercel.app` 返回 200 + 证书有效；`http://` 3xx → https（自有域名后续绑定后同法验收） |
| 自验命令 | 见部署说明 §五（curl + Vercel 控制台） |
| 依赖 | M01~M07 + 用户提供：Vercel 项目（GitHub 仓库已就绪）、giscus 配置（可选）；自定义域名非必需 |
| TDD 记录 | 2026-12-31：用户已在 Vercel 导入仓库并部署 → 线上域名 `https://blog-beta-ten-2gq7ipyfl6.vercel.app`；线上验证：首页 200、导航「首页/标签/项目」、首发文可见、`og:url` 与 `/sitemap.xml` 均指向默认域名（兜底生效）、内容对应最新提交 `c7c541e`（AC-14-1 ✅、AC-17-1 ✅）；剩余：AC-14-2（坏提交保留旧版）、AC-17-2（http→https 3xx）、AC-13-2（giscus 评论发表） |
| 状态 | ⬜ 待启动（等用户配置） |

## 五、实施批次与 TDD 循环

| 批次 | 任务模块 | 停点 |
|---|---|---|
| A | M01 → M02 → M03 → M04 → M05 → M06 → M07 | 本机全部自验通过后向用户汇报，并提交上线所需配置清单 |
| B | M08 | 等用户提供 Vercel 项目配置后，按部署说明执行上线验证与 PM 签署 |

每批固定走：PM 规格确认 → QA 测试先行（红）→ Dev TDD（红 → 绿 → 重构）→ QA 验收 →（需要部署）Ops 上线准备 → PM 签署。

## 六、验证方案

### 6.1 追溯矩阵

| AC | 测试用例 | 测试落点 | 层级 | 任务模块 | 状态 |
|---|---|---|---|---|---|
| AC-BLOG-01-1 | TC-M02-01 | `tests/unit/posts.test.ts`（读取 .md/.mdx 解析元数据） | 单元 | M02 | ✅ |
| AC-BLOG-01-2 | TC-M02-02 | `scripts/verify-site.mjs` V-03（MDX `<Callout>` 渲染） | 集成 | M02 | ✅ |
| AC-BLOG-01-3 | TC-M02-03 | `tests/unit/posts.test.ts`（缺 title/date 抛错含文件名+字段名） | 单元 | M02 | ✅ |
| AC-BLOG-02-1 | TC-M03-01 | `tests/unit/posts.test.ts` 排序 + `tests/component/post-list.test.tsx` + `verify-site` V-01 | 单元/组件/集成 | M03 | ✅ |
| AC-BLOG-02-2 | TC-M03-02 | `tests/unit/posts.test.ts`（空目录）+ `post-list.test.tsx`（「暂无文章」） | 单元/组件 | M03 | ✅ |
| AC-BLOG-03-1 | TC-M03-03 | `verify-site` V-02（`/posts/<slug>` 200 含标题/日期/标签/正文） | 集成 | M03 | ✅ |
| AC-BLOG-03-2 | TC-M03-04 | `tests/unit/posts.test.ts`（不存在 slug 为 null）+ `verify-site` V-04（404） | 单元/集成 | M03 | ✅ |
| AC-BLOG-03-3 | TC-M03-05 | `verify-site` V-03（`<pre><code>`、`<table>`、`<img>`、`<h2>`、`<h3>`） | 集成 | M03 | ✅ |
| AC-BLOG-04-1 | TC-M03-06 | `verify-site` V-02b（详情页显示自身标签、不显示无关标签） | 集成 | M03 | ✅ |
| AC-BLOG-04-2 | TC-M03-07 | `tests/unit/posts.test.ts`（getPostsByTag）+ `tags-view.test.tsx` + `verify-site` V-09 | 单元/组件/集成 | M03 | ✅ |
| AC-BLOG-04-3 | TC-M03-08 | `tests/unit/posts.test.ts`（getAllTags）+ `tags-view.test.tsx` + `verify-site` V-08 | 单元/组件/集成 | M03 | ✅ |
| AC-BLOG-05-1 | TC-M04-01 | `verify-site` V-05（title/description/og:title/og:description/og:url） | 集成 | M04 | ✅ |
| AC-BLOG-05-2 | TC-M04-02 | `verify-site` V-06（/sitemap.xml 200 + 合法 XML + 首页与文章 URL） | 集成 | M04 | ✅ |
| AC-BLOG-05-3 | TC-M04-03 | `verify-site` V-07（/robots.txt 200 + Sitemap 行） | 集成 | M04 | ✅ |
| AC-BLOG-06-1 | TC-M04-04 | `scripts/e2e-responsive.mjs` E-01（375px 三页无横向滚动） | 端到端（Playwright） | M04 | ✅ |
| AC-BLOG-06-2 | TC-M04-05 | `scripts/e2e-responsive.mjs` E-02（1280px 三页无横向滚动） | 端到端（Playwright） | M04 | ✅ |
| AC-BLOG-10-1 | TC-M05-01 | `tests/component/projects-view.test.tsx`（名称/简介/href） | 组件 | M05 | ✅ |
| AC-BLOG-10-2 | TC-M05-02 | `projects-view.test.tsx`（新条目渲染）+ 改 `data/projects.ts` 后重建验证 | 组件/构建后验证 | M05 | ✅ |
| AC-BLOG-10-3 | TC-M05-03 | `projects-view.test.tsx`（空状态）+ `verify-site` V-10 | 组件/集成 | M05 | ✅ |
| AC-BLOG-13-1 | TC-M06-01 | `tests/component/giscus-comments.test.tsx`（完整配置渲染 Giscus） | 组件 | M06 | ✅ |
| AC-BLOG-13-2 | TC-M06-02 | 部署后人工验证（GitHub 登录后在评论区发表评论） | 不可测层（人工） | M06 | ⬜ 待验证（2026-12-31 线上实测：4 个 giscus 变量已进构建生效，Discussions **#1** 已由 `giscus[bot]` 自动生成（分类 General，`node_id=DIC_kwDOWokOAM4DO0rg` 与环境变量一致）→ 链路通；但该讨论 `comments=0`、仅 2 个 reaction，尚缺一条带正文的用户评论） |
| AC-BLOG-13-3 | TC-M06-03 | `giscus-comments.test.tsx`（缺配置 null）+ `verify-site` V-13 | 组件/集成 | M06 | ✅ |
| AC-BLOG-14-1 | TC-M08-01 | 部署说明 §五 步骤 1~3（push → Vercel 自动构建 → 线上访问） | 部署后验证 | M08 | ✅（2026-12-31 线上实测：push `c7c541e` 后线上首页/详情页可访问且内容对应该提交） |
| AC-BLOG-14-2 | TC-M08-02 | 部署说明 §五 步骤 4（坏提交 → 部署失败 → 线上仍旧版） | 部署后验证 | M08 | ⬜ 待验证（需推送一次含构建错误的提交再 revert，等用户授权） |
| AC-BLOG-15-1 | TC-M01-01 | `npm install && npm run build` 退出码 0（本机实测） | 构建 | M01 | ✅ |
| AC-BLOG-15-2 | TC-M01-02 | `npm run dev` 后访问首页 HTTP 200（本机实测） | 开发启动 | M01 | ✅ |
| AC-BLOG-15-3 | TC-M01-03 | `npm test` 退出码 0、29 条用例通过（9 文件，本机实测） | 单元/组件 | M01 | ✅（2026-12-31 实测） |
| AC-BLOG-16-1 | TC-M01-04 | `tests/unit/security.test.ts`（密钥扫描 + .gitignore + .env.example） | 单元 | M01 | ✅ |
| AC-BLOG-16-2 | TC-M01-05 | `verify-site` V-14（页面 HTML 无密钥特征） | 集成 | M01 | ✅ |
| AC-BLOG-17-1 | TC-M08-03 | 部署说明 §五 步骤 5（`curl -I https://<site-domain>` 200 + 证书有效；M1 用 Vercel 默认域名 `*.vercel.app`） | 部署后验证 | M08 | ✅（2026-12-31 线上实测：HTTPS 取回 200，TLS 握手成功、证书有效） |
| AC-BLOG-17-2 | TC-M08-04 | 部署说明 §五 步骤 6（`curl -I http://<site-domain>` 返回 3xx → https） | 部署后验证 | M08 | ⬜ 待验证（本机到 `*.vercel.app` 链路超时，无法从本机发起点；待在可达网络执行或浏览器实测） |
| AC-BLOG-18-1 | TC-M07-01 | `verify-site` V-01（首页含首发文标题 + 「深度技术复盘」标签；详情页可读） | 集成 | M07 | ✅ |

> v1.2 说明：AC-BLOG-11-1/11-2/12-1/12-2 随 REQ-BLOG-11/12 作废删除；`verify-site` 的 V-11/V-12 改为撤除后的回归断言（`/services` 返回 404；详情页不含商业 CTA 与 `/services` 链接）。

### 6.2 回归范围与上线后验证

- 本机回归：每次改动后 `npm test` + `npm run build` + `npm run test:site` + `npm run test:e2e`。
- 上线后验证（Ops，部署说明 §五）：push 自动构建、构建失败保留旧版、HTTPS（Vercel 默认域名；自有域名后续绑定后同法验收）、http→https 重定向、giscus 评论链路、线上 sitemap/robots 可访问。

## 七、风险与边界 / 明确不做的事

- 不做 AI / 大模型功能（REQ-BLOG-07/08/09 暂缓）；不做数据库、登录、支付、吉他/尤克里里主题；不做商业转化内容（Services / Hire Me 与文章 CTA，REQ-BLOG-11/12 作废，2026-12-31）。
- 站点文案素材先用占位（C-05 待提供）：站点名「我的博客」、作者「站长」、项目清单为空——上线前请用户替换（或提供后由 Dev 替换）。
- giscus 需要 GitHub 仓库公开 + 启用 Discussions + 安装 giscus App 并生成配置（缺失时评论区不显示，不影响页面）。
- `NEXT_PUBLIC_SITE_URL` 未配置时默认 `http://localhost:3000`；线上必须配为正式域名（影响 sitemap / og:url）。
- 首发文内容为 Dev 起草的初稿，发布前可由用户润色。
- 上线（M08）依赖用户提供 Vercel 项目配置（GitHub 仓库已就绪；自定义域名非必需，默认域名即可上线；见部署说明 §〇 U1~U7）。

## 八、待确认事项（每条标注等谁）

| # | 事项 | 现状 / 默认口径 | 等谁 | 状态 |
|---|---|---|---|---|
| P-01 | 站点素材（C-05）：站点名、作者名、项目清单 | 站点名 / 作者 / 项目先用占位；生产 URL 用 Vercel 默认域名（Vercel 分配后自动生效，也可显式填 `NEXT_PUBLIC_SITE_URL`） | 用户 | ⬜ 待提供 |
| P-02 | giscus 配置（repo / repoId / category / categoryId） | 4 个变量已配并 Redeploy 生效（`categoryId=DIC_kwDOWokOAM4DO0rg`）；剩「在评论区发一条带正文的评论」完成 AC-13-2 | 用户（GitHub 侧操作） | 🔄 变量已配，待发评论 |
| P-03 | 无自定义域名时 REQ-BLOG-17 口径 | 方案 A（已选）：改为「Vercel 默认域名 HTTPS」验收 AC-17-1/17-2；自有域名作为后续可选优化 | 用户 | ✅ 已确认（2026-12-31，LTP-001 v1.5 / 工作流台账 P-20261231-01） |

## 九、变更记录

| 版本 | 日期 | 说明 |
|---|---|---|
| v1.0 | 2026-12-30 | 立项初版：PM 规格基线 + Dev 技术设计 §三 + 任务模块 M01~M08 + 追溯矩阵 |
| v1.1 | 2026-12-31 | 批次 A（M01~M07）完成本机实现与验证：回填 TDD 记录与状态、新增 D10（关闭 cacheComponents，全静态 SSG）、实测结果（`npm test` 29/29 · `npm run build` 0 · `npm run test:site` 15/15 · `npm run test:e2e` 6/6 · `npm run lint` 0 · `npm run dev` 首页 200）；清理脚手架默认素材（`public/*.svg`、默认 `favicon.ico`）并重写 README；修正文件边界清单与「部署说明 §〇」引用；M08 待用户配置 |
| v1.2 | 2026-12-31 | 规格同步 LTP-001 v1.4：撤除商业相关内容（REQ-BLOG-11 Services / Hire Me、REQ-BLOG-12 文章末尾 CTA 作废）；M05 缩减为 Projects 栏目，规格基线 13 REQ / 32 AC；删除相关路由、配置表、追溯矩阵行（AC-11/12）；V-11/V-12 改为撤除回归断言；新增 D11；实测（`npm test` 25/25 · `npm run build` 0 · `npm run test:site` 15/15 · `npm run test:e2e` 6/6 · `npm run lint` 0）；记录无域名待拍板 P-03 |
| v1.3 | 2026-12-31 | 规格同步 LTP-001 v1.5：REQ-BLOG-17 改用 Vercel 默认域名 HTTPS 验收（用户确认无自定义域名）；M08 依赖与验证口径改为「Vercel 项目配置」；`data/site.ts` 增加 `VERCEL_PROJECT_PRODUCTION_URL` 兜底 + 单测 TC-M01-06；新增 D12；实测（`npm test` 8 文件 29 用例 · `npm run build` 0 · `npm run test:site` 15/15 · `npm run test:e2e` 6/6 · `npm run lint` 0）；P-03 已确认 |
| v1.4 | 2026-12-31 | 站点已上线 Vercel 默认域名 `blog-beta-ten-2gq7ipyfl6.vercel.app`：线上验证记录入追溯矩阵（AC-14-1 ✅、AC-17-1 ✅），M08 状态 ⬜ → 🔄 进行中；同步 LTP-001 v1.6 的 REQ 现状刷新 |
| v1.5 | 2026-12-31 | giscus 线上链路打通：4 个 `NEXT_PUBLIC_GISCUS_*` 变量 + `NEXT_PUBLIC_SITE_URL` 已配并 Redeploy（实测前端产物内联 `repo=BellaYeoh/blog`、`repoId=R_kgDOWokOAA`、`category=General`、`categoryId=DIC_kwDOWokOAM4DO0rg`；线上文章页已渲染评论区区块）；仓库 Discussions **#1** 已由 `giscus[bot]` 自动生成（分类 General，`node_id` 与环境变量一致）→ widget → GitHub OAuth → GraphQL 链路验证通过；AC-13-2 仍 ⬜（该讨论 `comments=0`，尚缺一条带正文的用户评论）；P-02 状态 ⬜ → 🔄（变量已配，只差评论正文）；M06 / M08 状态同步 |
