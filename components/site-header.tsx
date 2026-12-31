import Link from "next/link";
import { siteConfig } from "@/data/site";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/tags", label: "标签" },
  { href: "/projects", label: "项目" },
  { href: "/services", label: "服务" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-4">
        <Link href="/" className="text-base font-bold tracking-tight">
          {siteConfig.name}
        </Link>
        <nav
          aria-label="主导航"
          className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-600"
        >
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-neutral-900">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
