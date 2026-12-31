import type { Metadata } from "next";
import { ProjectsView } from "@/components/projects-view";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "代表作与开源项目。",
};

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold tracking-tight">Projects</h1>
      <p className="mb-6 text-neutral-600">代表作与开源项目。</p>
      <ProjectsView projects={projects} />
    </div>
  );
}
