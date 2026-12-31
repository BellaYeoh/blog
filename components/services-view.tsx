import type { Service } from "@/data/services";

/**
 * Services / Hire Me 视图：服务清单 + 可点击联系方式（mailto），AC-BLOG-11-1。
 */
export function ServicesView({ services, email }: { services: Service[]; email: string }) {
  return (
    <div>
      <ul className="space-y-6">
        {services.map((service) => (
          <li key={service.title}>
            <h2 className="text-lg font-semibold">{service.title}</h2>
            <p className="mt-1 leading-7 text-neutral-700">{service.description}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 break-words text-neutral-800">
        联系邮箱：{" "}
        <a className="underline" href={`mailto:${email}`}>
          {email}
        </a>
      </p>
    </div>
  );
}
