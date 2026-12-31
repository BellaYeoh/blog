import { afterEach, describe, expect, it, vi } from "vitest";
import { getSiteUrl } from "@/data/site";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("data/site 站点 URL 解析", () => {
  it("TC-M01-06 优先使用 NEXT_PUBLIC_SITE_URL，并去掉末尾斜杠", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://blog.example.com/");
    expect(getSiteUrl()).toBe("https://blog.example.com");
  });

  it("TC-M01-06 未配置时回退到 Vercel 项目正式域名（无自定义域名的上线方式）", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "my-blog.vercel.app");
    expect(getSiteUrl()).toBe("https://my-blog.vercel.app");
  });

  it("TC-M01-06 Vercel 域名带协议前缀时也能正确拼接", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "https://my-blog.vercel.app");
    expect(getSiteUrl()).toBe("https://my-blog.vercel.app");
  });

  it("TC-M01-06 两者都缺失时回退到本地默认地址", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    expect(getSiteUrl()).toBe("http://localhost:3000");
  });
});
