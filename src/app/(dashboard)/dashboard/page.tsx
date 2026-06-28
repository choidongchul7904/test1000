import { KpiWidget } from "@/components/kpi-widget";
import { ProjectCard } from "@/components/project-card";
import { getDashboardData, hasSupabaseEnv } from "@/lib/data";

export default async function DashboardPage() {
  const { user, goals, projects } = await getDashboardData();
  const completedProjects = projects.filter((project) => project.status === "done");
  const publicProjects = projects.filter((project) => project.isPublic);
  const trackedHours = projects.reduce((total, project) => total + project.hoursTracked, 0);

  return (
    <main className="space-y-6">
      <section className="shell rounded-[2.5rem] p-8 sm:p-10">
        <p className="eyebrow">Dashboard</p>
        <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Welcome back, {user.displayName.split(" ")[0]}.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              Manage live projects, track momentum, and keep your public
              portfolio synced with the work that is already shipping.
            </p>
          </div>
          <div className="rounded-[1.5rem] bg-[#fff7ea] px-5 py-4 text-sm leading-6 text-muted">
            {hasSupabaseEnv()
              ? "Supabase keys detected. Replace demo data with real queries next."
              : "Demo data mode is active. Add Supabase keys to switch this dashboard to live data."}
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <KpiWidget
          label="Tracked hours"
          value={`${trackedHours}h`}
          detail="Useful for pricing, retrospectives, and future forecasting."
        />
        <KpiWidget
          label="Completed projects"
          value={`${completedProjects.length}/${projects.length}`}
          detail="Keep execution moving while building a reusable archive of proof."
        />
        <KpiWidget
          label="Public portfolio items"
          value={`${publicProjects.length}`}
          detail="These are already eligible for your public profile page."
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
            <button className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background">
              New project
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="shell rounded-[2rem] p-6">
            <p className="eyebrow">Goals</p>
            <div className="mt-4 space-y-5">
              {goals.map((goal) => {
                const progress = Math.min(
                  100,
                  Math.round((goal.currentValue / goal.targetValue) * 100),
                );

                return (
                  <div key={goal.id}>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <p className="font-semibold">{goal.title}</p>
                      <span className="text-muted">{goal.period}</span>
                    </div>
                    <div className="mt-3 h-3 rounded-full bg-black/8">
                      <div
                        className="h-3 rounded-full bg-accent"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="mt-2 text-sm text-muted">
                      {progress}% complete
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="shell rounded-[2rem] p-6">
            <p className="eyebrow">Portfolio sync</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              Public work is ready at `/jiyoon`
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted">
              When a project is marked public, the portfolio page can read it
              directly and render a new case study without manual copying.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
