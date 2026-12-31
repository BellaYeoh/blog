import fs from "node:fs";
import { chromium } from "playwright";
import { startNextServer } from "./next-server.mjs";

/**
 * 响应式端到端检查（对应 BLOG-PLAN-001 §6.1 的 E-01 / E-02）。
 * 视口 375×800 与 1280×900 下访问首页 / 文章详情 / Projects：
 *  - 无横向滚动（scrollWidth <= clientWidth）
 *  - 页面有正文内容
 *  - 主导航存在
 * 前置：`npm run build` 已生成 .next。
 */
const PORT = 3211;
const ROUTES = ["/", "/posts/how-i-built-this-ai-blog", "/projects"];
const VIEWPORTS = [
  { id: "E-01", label: "375px", width: 375, height: 800 },
  { id: "E-02", label: "1280px", width: 1280, height: 900 },
];

if (!fs.existsSync(".next")) {
  console.error("未找到 .next 构建产物，请先运行 `npm run build`。");
  process.exit(1);
}

let passed = 0;
let failed = 0;

function check(id, label, condition, detail = "") {
  if (condition) {
    passed += 1;
    console.log(`  PASS ${id} ${label}`);
  } else {
    failed += 1;
    console.log(`  FAIL ${id} ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

async function main() {
  const server = await startNextServer(PORT);
  let browser;
  try {
    console.log(`e2e-responsive @ ${server.baseUrl}`);
    browser = await chromium.launch();

    for (const viewport of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
      });
      const page = await context.newPage();

      for (const route of ROUTES) {
        const res = await page.goto(`${server.baseUrl}${route}`, { waitUntil: "load" });
        const metrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          textLength: document.body.innerText.trim().length,
          navCount: document.querySelectorAll('nav[aria-label="主导航"]').length,
        }));

        const ok =
          res?.status() === 200 &&
          metrics.textLength > 0 &&
          metrics.navCount >= 1 &&
          metrics.scrollWidth <= metrics.clientWidth;
        check(
          viewport.id,
          `${viewport.label} ${route} 无横向滚动且内容/导航正常`,
          ok,
          `status=${res?.status()} scrollWidth=${metrics.scrollWidth} clientWidth=${metrics.clientWidth} textLength=${metrics.textLength} nav=${metrics.navCount}`,
        );
      }

      await context.close();
    }

    console.log(`\n结果：${passed} 通过 / ${passed + failed} 项`);
    if (failed > 0) process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
    await server.stop();
  }
}

main().catch((err) => {
  console.error("e2e-responsive 运行失败：", err);
  process.exit(1);
});
