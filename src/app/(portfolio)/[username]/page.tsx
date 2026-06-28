import { getPublicPortfolioByUsername } from "@/lib/data";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PortfolioPageProps = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({
  params,
}: PortfolioPageProps): Promise<Metadata> {
  const { username } = await params;
  const data = await getPublicPortfolioByUsername(username);

  if (!data) {
    return {
      title: "Portfolio not found",
    };
  }

  return {
    title: `${data.profile.displayName} | SoloWorks Portfolio`,
    description: data.profile.headline,
  };
}

export default async function PortfolioPage({ params }: PortfolioPageProps) {
  const { username } = await params;
  const data = await getPublicPortfolioByUsername(username);

  if (!data) {
    notFound();
  }

  return (
    <main className="min-h-screen px-6 py-8 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="shell rounded-[2.5rem] p-8 sm:p-10">
          <p className="eyebrow">Public portfolio</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">
            {data.profile.displayName}
          </h1>
          <p className="mt-5 max-w-3xl text-xl leading-8 text-muted">
            {data.profile.headline}
          </p>
          <p className="mt-6 max-w-3xl text-base leading-7 text-muted">
            {data.profile.bio}
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {data.projects.map((project) => (
            <article key={project.id} className="shell rounded-[2rem] p-6">
              <p className="eyebrow">Case study</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight">
                {project.title}
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted">
                {project.summary}
              </p>
              <div className="mt-5 rounded-[1.5rem] bg-[#fff7ea] p-4">
                <p className="text-sm text-muted">Outcome</p>
                <p className="mt-2 text-lg font-semibold">{project.kpiResult}</p>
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
            </article>
          ))}
        </section>

        <footer className="pb-8 text-center text-sm text-muted">
          Powered by SoloWorks
        </footer>
      </div>
    </main>
  );
}
