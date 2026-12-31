import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="text-5xl font-bold text-neutral-300">404</p>
      <h1 className="mt-4 text-xl font-semibold">页面不存在</h1>
      <p className="mt-2 text-neutral-600">你访问的页面不存在或已被移动。</p>
      <Link href="/" className="mt-6 inline-block underline">
        返回首页
      </Link>
    </div>
  );
}
