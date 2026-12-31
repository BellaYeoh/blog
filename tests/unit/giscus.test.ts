import { afterEach, describe, expect, it, vi } from "vitest";
import { getGiscusConfig } from "@/lib/giscus";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("lib/giscus 配置读取", () => {
  it("TC-M06-03 缺任一 giscus 变量时返回 null", () => {
    vi.stubEnv("NEXT_PUBLIC_GISCUS_REPO", "owner/repo");
    vi.stubEnv("NEXT_PUBLIC_GISCUS_REPO_ID", "R_123");
    vi.stubEnv("NEXT_PUBLIC_GISCUS_CATEGORY", "Comments");
    vi.stubEnv("NEXT_PUBLIC_GISCUS_CATEGORY_ID", "");
    expect(getGiscusConfig()).toBeNull();
  });

  it("TC-M06-01 四个 giscus 变量齐全时返回配置", () => {
    vi.stubEnv("NEXT_PUBLIC_GISCUS_REPO", "owner/repo");
    vi.stubEnv("NEXT_PUBLIC_GISCUS_REPO_ID", "R_123");
    vi.stubEnv("NEXT_PUBLIC_GISCUS_CATEGORY", "Comments");
    vi.stubEnv("NEXT_PUBLIC_GISCUS_CATEGORY_ID", "DIC_456");
    expect(getGiscusConfig()).toEqual({
      repo: "owner/repo",
      repoId: "R_123",
      category: "Comments",
      categoryId: "DIC_456",
    });
  });
});
