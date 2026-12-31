import type { Project } from "@/data/projects";

/**
 * Projects 栏目视图：展示项目名称、简介、链接与技术要点；无数据时显示空状态（AC-BLOG-10-1、10-3）。
 */
export function ProjectsView({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <p data-testid="empty-state" className="py-12 text-center text-neutral-500">
        暂无项目
      </p>
    );
  }

  return (
    <ul className="space-y-6">
      {projects.map((project) => (
        <li key={project.name} className="rounded-lg border border-neutral-200 p-5">
          <h2 className="break-words text-lg font-semibold">{project.name}</h2>
          <p className="mt-2 break-words leading-7 text-neutral-700">{project.description}</p>
          {project.highlights?.length ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-neutral-700">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          ) : null}
          {project.demoUrl || project.repoUrl ? (
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              {project.demoUrl ? (
                <a className="underline" href={project.demoUrl}>
                  在线 Demo
                </a>
              ) : null}
              {project.repoUrl ? (
                <a className="underline" href={project.repoUrl}>
                  代码仓库
                </a>
              ) : null}
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
