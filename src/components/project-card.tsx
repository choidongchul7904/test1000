import type { Project } from "@/lib/mock-data";
import Link from "next/link";

const statusLabel: Record<Project["status"], string> = {
  todo: "Queued",
  in_progress: "In progress",
  done: "Done",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="shell rounded-[2rem] p-5 transition-transform duration-200 hover:-translate-y-1">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            {statusLabel[project.status]}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight">
            {project.title}
          </h3>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            project.isPublic
              ? "bg-accent text-white"
              : "bg-black/6 text-foreground"
          }`}
        >
          {project.isPublic ? "Public" : "Private"}
        </span>
      </div>
      <p className="text-sm leading-6 text-muted">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.techStack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-line px-3 py-1 text-xs text-muted"
          >
            {item}
          </span>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between text-sm">
        <div>
          <p className="text-muted">Tracked time</p>
          <p className="font-semibold">{project.hoursTracked} hrs</p>
        </div>
        <Link
          href={`/projects/${project.id}`}
          className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background"
        >
          View project
        </Link>
      </div>
    </article>
  );
}
