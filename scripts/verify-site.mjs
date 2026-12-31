import fs from "node:fs";
import { startNextServer } from "./next-server.mjs";

/**
 * 集成验证脚本（对应 BLOG-PLAN-001 §6.1 的 V-01 ~ V-14）。
 * 前置：`npm run build` 已生成 .next。
 * 注意：NEXT_PUBLIC_SITE_URL 在构建时内联，sitemap / robots / og:url 的断言用构建时的站点 URL。
 */
const PORT = 3210;
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000").replace(
  /\/+$/,
  "",
);
const POST_TITLE = "我是如何用 Next.js + Vercel AI SDK + GitHub 搭建这个 AI 博客的";
const POST_SLUG = "how-i-built-this-ai-blog";
const OWN_TAG = "深度技术复盘";
const OTHER_TAG = "独立观点与测评";
const SERVICES = ["AI 应用 MVP 开发", "独立站搭建", "技术咨询"];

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

function metaContent(html, attr, key) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const tag = tags.find((t) => t.includes(`${attr}="${key}"`));
  if (!tag) return null;
  return tag.match(/content="([^"]*)"/i)?.[1] ?? null;
}

async function main() {
  const server = await startNextServer(PORT);
  const base = server.baseUrl;
  const get = async (pathname) => {
    const res = await fetch(`${base}${pathname}`, { redirect: "manual" });
    const text = await res.text();
    // React SSR 会在文本节点与表达式之间插入 <!-- -->，纯文本断言前先剥离注释
    return { status: res.status, text, plain: text.replace(/<!--[\s\S]*?-->/g, "") };
  };

  try {
    console.log(`verify-site @ ${base}（SITE_URL=${SITE_URL}）`);

    // V-01 首页：200 + 首发文标题 + 标签
    const home = await get("/");
    check(
      "V-01",
      "首页 200 且包含首发文标题与「深度技术复盘」标签",
      home.status === 200 && home.plain.includes(POST_TITLE) && home.plain.includes(OWN_TAG),
      `status=${home.status}`,
    );

    // V-02 文章详情：200 + 标题/日期/标签/正文
    const post = await get(`/posts/${POST_SLUG}`);
    check(
      "V-02",
      "文章详情 200 且包含标题/日期/标签/正文",
      post.status === 200 &&
        post.plain.includes(POST_TITLE) &&
        post.plain.includes("2026-12-30") &&
        post.plain.includes(OWN_TAG) &&
        post.plain.includes("为什么是 Next.js + MDX"),
      `status=${post.status}`,
    );

    // V-02b 详情页只显示自身标签
    check(
      "V-02b",
      "详情页只显示自身标签，不显示无关标签",
      post.plain.includes(OWN_TAG) && !post.plain.includes(OTHER_TAG),
    );

    // V-03 MDX 渲染：代码块 / 表格 / 图片 / h2 / h3 / Callout
    const hasPreCode = /<pre[^>]*>\s*<code/i.test(post.text);
    const hasTable = /<table/i.test(post.text);
    const hasImg = /<img[^>]+src="\/images\/blog-cover\.svg"/i.test(post.text);
    const hasH2 = /<h2/i.test(post.text);
    const hasH3 = /<h3/i.test(post.text);
    const hasCallout = /data-callout="tip"/i.test(post.text);
    check(
      "V-03",
      "MDX 正常渲染代码块/表格/图片/标题/Callout",
      hasPreCode && hasTable && hasImg && hasH2 && hasH3 && hasCallout,
      `pre=${hasPreCode} table=${hasTable} img=${hasImg} h2=${hasH2} h3=${hasH3} callout=${hasCallout}`,
    );

    // V-04 404
    const missing = await get("/posts/no-such-post-xyz");
    check(
      "V-04",
      "不存在的文章返回 404 且包含「页面不存在」",
      missing.status === 404 && missing.plain.includes("页面不存在"),
      `status=${missing.status}`,
    );

    // V-05 head 元数据
    const titleText = post.text.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "";
    const desc = metaContent(post.text, "name", "description");
    const ogTitle = metaContent(post.text, "property", "og:title");
    const ogDesc = metaContent(post.text, "property", "og:description");
    const ogUrl = metaContent(post.text, "property", "og:url");
    check(
      "V-05",
      "详情页 head 含 title/description/og:title/og:description/og:url",
      titleText.includes(POST_TITLE) &&
        Boolean(desc) &&
        ogTitle === POST_TITLE &&
        Boolean(ogDesc) &&
        ogUrl === `${SITE_URL}/posts/${POST_SLUG}`,
      `title=${titleText} desc=${desc} ogTitle=${ogTitle} ogDesc=${ogDesc} ogUrl=${ogUrl}`,
    );

    // V-06 sitemap
    const sitemap = await get("/sitemap.xml");
    check(
      "V-06",
      "sitemap.xml 200 且包含首页与文章 URL",
      sitemap.status === 200 &&
        sitemap.text.trimStart().startsWith("<?xml") &&
        sitemap.text.includes(`<loc>${SITE_URL}/</loc>`) &&
        sitemap.text.includes(`<loc>${SITE_URL}/posts/${POST_SLUG}</loc>`),
      `status=${sitemap.status} body=${sitemap.text.slice(0, 200)}`,
    );

    // V-07 robots
    const robots = await get("/robots.txt");
    check(
      "V-07",
      "robots.txt 200 且包含 Sitemap 行",
      robots.status === 200 && robots.plain.includes(`Sitemap: ${SITE_URL}/sitemap.xml`),
      `status=${robots.status} body=${robots.text.slice(0, 200)}`,
    );

    // V-08 /tags
    const tagsPage = await get("/tags");
    check(
      "V-08",
      "/tags 200 且列出标签与文章数量",
      tagsPage.status === 200 &&
        tagsPage.plain.includes(OWN_TAG) &&
        tagsPage.plain.includes("1 篇"),
      `status=${tagsPage.status}`,
    );

    // V-09 /tags/[tag]
    const tagOwn = await get(`/tags/${encodeURIComponent(OWN_TAG)}`);
    const tagOther = await get(`/tags/${encodeURIComponent(OTHER_TAG)}`);
    check(
      "V-09",
      "按标签筛选：目标标签页含文章，无文章标签页显示空状态",
      tagOwn.status === 200 &&
        tagOwn.plain.includes(POST_TITLE) &&
        tagOther.status === 200 &&
        tagOther.plain.includes("该标签下暂无文章") &&
        !tagOther.plain.includes(POST_TITLE),
      `own=${tagOwn.status} other=${tagOther.status}`,
    );

    // V-10 /projects
    const projects = await get("/projects");
    check(
      "V-10",
      "/projects 200 且空状态显示「暂无项目」",
      projects.status === 200 && projects.plain.includes("暂无项目"),
      `status=${projects.status}`,
    );

    // V-11 /services
    const services = await get("/services");
    check(
      "V-11",
      "/services 200 含 3 项服务与 mailto 链接",
      services.status === 200 &&
        SERVICES.every((name) => services.plain.includes(name)) &&
        services.text.includes('href="mailto:your-email@example.com"'),
      `status=${services.status}`,
    );

    // V-12 文章 CTA
    check(
      "V-12",
      "详情页含文章末尾 CTA 与 /services 链接",
      post.plain.includes("有合作或定制需求？") && post.text.includes('href="/services"'),
    );

    // V-13 未配置 giscus 时不渲染评论区
    check(
      "V-13",
      "未配置 giscus 时详情页不渲染评论区",
      !post.text.includes("giscus.app") && !post.text.includes('aria-label="评论区"'),
    );

    // V-14 HTML 无密钥特征
    const secretRe = /sk-[A-Za-z0-9_-]{20,}/;
    check(
      "V-14",
      "首页与详情页 HTML 无密钥特征",
      !secretRe.test(home.text) && !secretRe.test(post.text),
    );

    console.log(`\n结果：${passed} 通过 / ${passed + failed} 项`);
    if (failed > 0) process.exitCode = 1;
  } finally {
    await server.stop();
  }
}

main().catch((err) => {
  console.error("verify-site 运行失败：", err);
  process.exit(1);
});
