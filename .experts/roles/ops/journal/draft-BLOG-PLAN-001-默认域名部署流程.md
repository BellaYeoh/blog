# journal · ops · draft-BLOG-PLAN-001-默认域名部署流程 · 2026-12-31

- 结论：部署流程改为「不依赖自定义域名」：Vercel 导入 GitHub 仓库 → Deploy → 分配默认域名 `https://<project>.vercel.app`（自动 HTTPS、http 强制跳转）→ 部署说明 U2 降级为可选、U4 的 `NEXT_PUBLIC_SITE_URL` 降为「建议填」、§五 验证命令占位符统一为 `<站点域名>`。自有域名以后再绑，绑定后改环境变量 + Redeploy。
- 类型：更好的做法
- 经过：REQ-17 口径改为默认域名验收后（LTP v1.5 / PLAN v1.3），同步改部署说明：§〇 U2/U4、§二 环境变量表、§四 部署顺序（GitHub 步骤标记已完成、补默认域名记录）、§五 9 步验证命令；另在代码里加 `VERCEL_PROJECT_PRODUCTION_URL` 兜底，避免用户漏配环境变量导致 sitemap/og 指向 localhost。
- 下次：部署说明里的每条命令占位符要与验收口径一致（`<站点域名>` 而非 `<域名>`）；平台自动能力（默认域名证书、强制 HTTPS）要在上线后实测一遍再签署 AC-17-1/17-2。
