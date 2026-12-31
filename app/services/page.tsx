import type { Metadata } from "next";
import { ServicesView } from "@/components/services-view";
import { contactEmail, services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services / Hire Me",
  description: "可提供的服务与联系方式。",
};

export default function ServicesPage() {
  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold tracking-tight">Services / Hire Me</h1>
      <p className="mb-6 text-neutral-600">可提供的服务与联系方式。</p>
      <ServicesView services={services} email={contactEmail} />
    </div>
  );
}
