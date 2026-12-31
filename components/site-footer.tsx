import { siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-neutral-200 py-6 text-center text-xs text-neutral-500">
      © {new Date().getFullYear()} {siteConfig.author} · {siteConfig.name}
    </footer>
  );
}
