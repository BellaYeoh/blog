import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  ".git",
  ".experts",
  "coverage",
  ".vercel",
  "docs",
  "out",
]);
const SECRET_PATTERNS = [
  /sk-[A-Za-z0-9_-]{20,}/,
  /ghp_[A-Za-z0-9]{20,}/,
  /AIza[0-9A-Za-z_-]{20,}/,
];
const TEXT_EXT =
  /\.(ts|tsx|js|jsx|mjs|json|md|mdx|css|svg|txt|example|ico)$|^\.env\.example$|^\.gitignore$/;

function collectFiles(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") && entry.name !== ".env.example" && entry.name !== ".gitignore") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      collectFiles(full, out);
    } else if (TEXT_EXT.test(entry.name) && entry.name !== "package-lock.json") {
      out.push(full);
    }
  }
  return out;
}

describe("凭据与配置安全（REQ-BLOG-16）", () => {
  it("TC-M01-04 仓库文件中不存在真实密钥，且 .gitignore / .env.example 配置正确", () => {
    const files = collectFiles(ROOT).filter((file) => !file.endsWith("security.test.ts"));
    expect(files.length).toBeGreaterThan(0);

    const leaks: string[] = [];
    for (const file of files) {
      const text = fs.readFileSync(file, "utf8");
      for (const pattern of SECRET_PATTERNS) {
        if (pattern.test(text)) leaks.push(`${path.relative(ROOT, file)} matched ${pattern}`);
      }
    }
    expect(leaks).toEqual([]);

    const gitignore = fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8");
    expect(gitignore).toContain(".env*.local");
    expect(gitignore).toContain("!.env.example");

    const example = fs.readFileSync(path.join(ROOT, ".env.example"), "utf8");
    const lines = example
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"));
    expect(lines.length).toBe(5);
    for (const line of lines) {
      // 只允许「变量名=」，不允许带任何真实值
      expect(line).toMatch(/^[A-Z0-9_]+=$/);
    }
    const names = lines.map((line) => line.replace(/=$/, ""));
    expect(names).toEqual(
      expect.arrayContaining([
        "NEXT_PUBLIC_SITE_URL",
        "NEXT_PUBLIC_GISCUS_REPO",
        "NEXT_PUBLIC_GISCUS_REPO_ID",
        "NEXT_PUBLIC_GISCUS_CATEGORY",
        "NEXT_PUBLIC_GISCUS_CATEGORY_ID",
      ]),
    );
  });
});
