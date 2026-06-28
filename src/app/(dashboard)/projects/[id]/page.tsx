import { getProjectById } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

type ProjectPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <main className="space-y-6">
      <section className="shell rounded-[2.5rem] p-8 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Project detail</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight">
              {project.title}
            </h1>
          </div>
          <Link
            href="/dashboard"
            className="rounded-full border border-line px-4 py-2 text-sm font-semibold"
          >
            Back to dashboard
          </Link>
        </div>
        <p className="mt-5 max-w-3xl text-base leading-7 text-muted">
          {project.summary}
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="shell rounded-[2rem] p-6">
          <h2 className="text-2xl font-semibold tracking-tight">Execution notes</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.5rem] bg-white/60 p-4">
              <p className="text-sm text-muted">Status</p>
              <p className="mt-2 text-lg font-semibold">{project.status}</p>
            </div>
            <div className="rounded-[1.5rem] bg-white/60 p-4">
              <p className="text-sm text-muted">Tracked hours</p>
              <p className="mt-2 text-lg font-semibold">{project.hoursTracked}h</p>
            </div>
            <div className="rounded-[1.5rem] bg-white/60 p-4">
              <p className="text-sm text-muted">KPI target</p>
              <p className="mt-2 text-lg font-semibold">{project.kpiTarget}</p>
            </div>
            <div className="rounded-[1.5rem] bg-white/60 p-4">
              <p className="text-sm text-muted">Current result</p>
              <p className="mt-2 text-lg font-semibold">{project.kpiResult}</p>
            </div>
          </div>
        </div>

        <div className="shell rounded-[2rem] p-6">
          <h2 className="text-2xl font-semibold tracking-tight">Publishing state</h2>
          <p className="mt-4 text-sm leading-6 text-muted">
            This is where the public toggle, case-study summary, and assets
            would feed the portfolio generator.
          </p>
          <div className="mt-5 rounded-[1.5rem] bg-[#173f3a] p-5 text-white">
            <p className="text-sm uppercase tracking-[0.18em] text-white/65">
              Visibility
            </p>
            <p className="mt-2 text-2xl font-semibold">
              {project.isPublic ? "Public" : "Private"}
            </p>
          </div>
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
        </div>
      </section>
    </main>
  );
}
