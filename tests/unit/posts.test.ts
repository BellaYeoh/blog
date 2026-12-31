import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  FrontmatterError,
  getAllPosts,
  getAllTags,
  getPostBySlug,
  getPostsByTag,
  parsePostFile,
} from "@/lib/posts";

const dirs: string[] = [];

function makePosts(files: Record<string, string>): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "blog-posts-"));
  dirs.push(dir);
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(dir, name), content, "utf8");
  }
  return dir;
}

afterEach(() => {
  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

const postA = `---
title: "文章 A"
date: "2026-12-30"
tags: ["深度技术复盘"]
---

A 正文
`;

const postB = `---
title: "文章 B"
date: "2026-12-01"
tags: ["独立观点与测评", "深度技术复盘"]
---

B 正文
`;

const postC = `---
title: "文章 C"
date: "2026-10-15"
tags: ["独立观点与测评"]
---

C 正文
`;

describe("lib/posts 内容层", () => {
  it("TC-M02-01 读取 .md 与 .mdx 文章并解析 title/date/tags 元数据", () => {
    const dir = makePosts({ "a.md": postA, "b.mdx": postB });
    const posts = getAllPosts(dir);
    expect(posts).toHaveLength(2);
    expect(posts.find((p) => p.slug === "a")).toMatchObject({
      title: "文章 A",
      date: "2026-12-30",
      tags: ["深度技术复盘"],
      content: expect.stringContaining("A 正文"),
    });
    expect(posts.find((p) => p.slug === "b")?.title).toBe("文章 B");
  });

  it("TC-M03-01 按 date 降序排列文章", () => {
    const dir = makePosts({ "a.md": postA, "b.md": postB, "c.md": postC });
    expect(getAllPosts(dir).map((p) => p.slug)).toEqual(["a", "b", "c"]);
  });

  it("TC-M03-02 空目录返回空数组", () => {
    const dir = makePosts({});
    expect(getAllPosts(dir)).toEqual([]);
  });

  it("TC-M02-03 缺 title 抛错并包含文件名与字段名", () => {
    const dir = makePosts({ "broken.md": `---\ndate: "2026-12-30"\n---\n正文\n` });
    expect(() => getAllPosts(dir)).toThrowError(FrontmatterError);
    expect(() => getAllPosts(dir)).toThrowError(/broken\.md/);
    expect(() => getAllPosts(dir)).toThrowError(/title/);
  });

  it("TC-M02-03 缺 date 抛错并包含文件名与字段名", () => {
    const dir = makePosts({ "no-date.mdx": `---\ntitle: "无日期"\n---\n正文\n` });
    expect(() => getAllPosts(dir)).toThrowError(/no-date\.mdx/);
    expect(() => getAllPosts(dir)).toThrowError(/date/);
  });

  it("TC-M02-03 非法 date 抛错并包含文件名与 date", () => {
    const dir = makePosts({
      "bad-date.md": `---\ntitle: "坏日期"\ndate: "2026/12/30"\n---\n正文\n`,
    });
    expect(() => getAllPosts(dir)).toThrowError(/bad-date\.md/);
    expect(() => getAllPosts(dir)).toThrowError(/date/);
  });

  it("TC-M03-03 slug 为文件名去扩展名", () => {
    const parsed = parsePostFile(
      "hello-world.mdx",
      `---\ntitle: "Hello"\ndate: "2026-12-30"\n---\n正文`,
    );
    expect(parsed.slug).toBe("hello-world");
  });

  it("TC-M03-04 不存在的 slug 返回 null；存在的 slug 返回文章", () => {
    const dir = makePosts({ "a.md": postA });
    expect(getPostBySlug("nope", dir)).toBeNull();
    expect(getPostBySlug("a", dir)?.title).toBe("文章 A");
  });

  it("TC-M03-08 getAllTags 统计全部标签及其文章数量", () => {
    const dir = makePosts({ "a.md": postA, "b.md": postB, "c.md": postC });
    const tags = getAllTags(dir);
    expect(tags).toHaveLength(2);
    expect(tags).toEqual(
      expect.arrayContaining([
        { tag: "深度技术复盘", count: 2 },
        { tag: "独立观点与测评", count: 2 },
      ]),
    );
  });

  it("TC-M03-07 getPostsByTag 只返回带该标签的文章", () => {
    const dir = makePosts({ "a.md": postA, "b.md": postB, "c.md": postC });
    expect(getPostsByTag("深度技术复盘", dir).map((p) => p.slug)).toEqual(["a", "b"]);
    expect(getPostsByTag("不存在的标签", dir)).toEqual([]);
  });
});
