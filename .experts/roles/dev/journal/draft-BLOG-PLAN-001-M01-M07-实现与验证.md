# journal · dev · draft-BLOG-PLAN-001-M01-M07 · 2026-12-31

- 结论：批次 A（M01~M07）在本机完成实现与验证：`npm test` 9 文件 29 用例通过、`npm run build` 退出码 0（12 静态页）、`npm run test:site` 15/15、`npm run test:e2e` 6/6、`npm run lint` 退出码 0、`npm run dev` 首页 HTTP 200。M08 上线待用户提供 GitHub / Vercel / 域名配置（部署说明 §〇 U1~U7）。
- 类型：踩坑教训
- 经过：
  1. 脚手架：工作区已有 `.experts/`，`create-next-app .` 报冲突 → 在 `/tmp/blog-scaffold` 生成后 `cp -R` 回工作区。
  2. 依赖：`@types/node@^20` 与 vitest 5 的 peer 依赖冲突（ERESOLVE）→ 升 `@types/node@^24` 后安装成功。
  3. 构建：`@giscus/react` 的 `repo` 要求 `` `${string}/${string}` `` 模板字面量类型 → `giscus-comments.tsx` 加类型断言；Next 16.5.3 脚手架默认 `cacheComponents: true` + `partialPrefetching: true` 使 `SiteFooter` 的 `new Date()` 在 `/_not-found` 预渲染报错 `encountered the unstable value new Date()` → 本站全静态 SSG 不需要该特性，关闭两项（记入 BLOG-PLAN-001 D10）。
  4. SSR 文本断言：`{count} 篇` 被 React SSR 渲染成 `1<!-- --> 篇`，导致 verify-site V-08 原始 HTML 断言失败 → TagsView 改为输出单字符串，verify-site 文本断言前剥离 HTML 注释。
  5. Playwright 1.66.1 需要 chromium 1260，本机缓存只有 1243 → `npx playwright install chromium` 后 E2E 6/6 通过。
  6. 配置化 AC 实测：临时改 `data/projects.ts`、`data/site.ts`（email，`contactEmail` 取自 `siteConfig.email`）、`data/cta.ts` → 重建后 3 条 AC 全 PASS → 还原 data 文件并重建基线（复跑 test/build/test:site/test:e2e 全绿）。
- 下次：
  1. Next.js 新脚手架默认开启的新特性（如 cacheComponents）与本项目静态用法冲突时，先评估是否真需要，不需要就关掉并记进计划决策表。
  2. 集成脚本对 SSR 文本做 `includes` 断言前先剥离 `<!-- -->` 注释；组件里尽量输出整段文本（模板字符串）。
  3. 新装 Playwright 后先跑 `npx playwright install chromium` 再跑 E2E，缓存 revision 不会自动复用。
  4. `data/*.ts` 的「改配置→重建」AC 用一次临时改动 + 重建 + 还原验证，别只在组件测试里断言。
