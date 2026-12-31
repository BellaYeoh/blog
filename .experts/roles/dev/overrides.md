# 项目级补充 · dev · AI 个人博客（BLOG）

> 状态：✅ 生效中（2026-12-31 随 M01~M07 实现刷新）
> 只能加项目专属做法，不能松绑专家卡边界。

## 一、本项目特有做法（照着做）

| # | 做法 | 为什么 | 依据 |
|---|---|---|---|
| 1 | 提交与 push 由用户发起：Dev 不 `git add` / commit / push（仅用户明确授权后才执行；首次授权 2026-12-31 已推送 `main`） | 专家流程硬规则 | expert-dev 边界 |
| 2 | 全站静态 SSG：`next.config.ts` 关闭脚手架默认的 `cacheComponents` / `partialPrefetching`，页面用 `generateStaticParams` + 构建时读 `posts/` | 开启 `cacheComponents` 后 `SiteFooter` 的 `new Date()` 预渲染报错 | BLOG-PLAN-001 D10 |
| 3 | 集成脚本对 SSR 文本做 `includes` 断言前先剥离 `<!-- -->` 注释；组件文本尽量输出整段模板字符串（如 `` `${count} 篇` ``） | React SSR 会在文本与表达式间插入注释节点 | dev journal 2026-12-31 |
| 4 | 改 `data/*.ts` 后需 `npm run build` 才生效；验证「改配置→重建」用「临时改 → 重建 → 断言 → 还原 → 重建基线」 | AC-10-2/11-2/12-2 | dev journal 2026-12-31 |

## 二、本项目要额外注意的

| # | 注意什么 | 触发场景 |
|---|---|---|
| 1 | 仓库已 git init 并推送 GitHub `main`（远端 `https://github.com/BellaYeoh/blog.git`，首个提交 `387cb1b`）；初始化 Next.js 时若目录已有 `.experts/` 冲突，先在 `/tmp` 生成再 `cp -R` 回工作区 | git 相关操作 |
| 2 | 每次改动后按序回归：`npm test` → `npm run build` → `npm run test:site` → `npm run test:e2e`；新装 Playwright 后先 `npx playwright install chromium`（缓存 revision 不自动复用） | 改代码后 / 首次跑 E2E |
| 3 | 技术栈约束见 BLOG-LTP-001 §三：从零搭建 Next.js App Router + Tailwind + MDX（不用模板）；首版不接 AI / 大模型；敏感凭据只在环境变量 | 技术设计 / 实现 |
| 4 | 文章内容源为仓库 `posts/` 下 Markdown/MDX；站点数据（服务、项目、CTA）尽量配置化 | 实现 |
| 5 | 依赖坑：`@types/node` 用 `^24`（`^20` 与 vitest 5 的 peer 依赖 ERESOLVE）；`@giscus/react` 的 `repo` 需断言为 `` `${string}/${string}` `` | 装依赖 / 改 giscus 组件 |

## 三、与专家卡的冲突（登记，不自行裁定）

| # | 专家卡怎么写 | 本项目里发生了什么 | 建议 | 状态 |
|---|---|---|---|---|
| — | — | — | — | — |

## 不许改的（边界）

沿用 `expert-dev`「边界：遇到这些就停」，本项目不例外。
