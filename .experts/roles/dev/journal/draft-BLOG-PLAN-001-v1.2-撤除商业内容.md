# journal · dev · draft-BLOG-PLAN-001-v1.2-撤除商业内容 · 2026-12-31

- 结论：按 LTP-001 v1.4 / PLAN-001 v1.2 撤除商业内容：删除 `app/services/page.tsx`、`components/services-view.tsx`、`components/article-cta.tsx`、`data/services.ts`、`data/cta.ts` 及对应 2 个组件测试；`site-header` 去掉「服务」导航、文章页去掉 CTA、`siteConfig.email` 移除、首发文去掉 Services / CTA 提及、README 同步。`verify-site` 的 V-11/V-12 改为回归断言（`/services` 404；详情页无商业 CTA 与 `/services` 链接）。复跑全绿：`npm test` 7 文件 25 用例、`npm run build` 0（路由表无 `/services`）、`npm run test:site` 15/15、`npm run test:e2e` 6/6、`npm run lint` 0。
- 类型：踩坑教训
- 经过：先删代码/测试 → 改 5 个引用文件 → 把 verify-site 两个正向断言改成撤除回归断言（否则测试会随功能一起删掉，失去回归保护）→ 全量复跑通过后再同步规格/计划/台账/部署说明。
- 下次：删功能时把原正向测试改成「已下线」的负向回归断言（404 / 不渲染关键文案），比直接删断言更能防回潮。
