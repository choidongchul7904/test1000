import Link from "next/link";

const features = [
  "Project dashboard with status lanes and measurable outcomes",
  "Quick time tracking that turns work hours into useful business data",
  "Instant public portfolio pages generated from completed work",
];

export default function Home() {
  return (
    <main className="soft-grid min-h-screen px-6 py-8 text-foreground sm:px-10 lg:px-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <section className="shell overflow-hidden rounded-[2.5rem] p-8 sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="eyebrow">For solo founders and multi-hyphenate creators</p>
              <h1 className="section-title mt-5 max-w-4xl">
                Run your projects like a studio and publish them like a brand.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
                SoloWorks keeps goals, live projects, tracked time, and your
                public portfolio in one connected system. Update the work once,
                and your proof of execution updates with it.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
                >
                  Open dashboard
                </Link>
                <Link
                  href="/jiyoon"
                  className="rounded-full border border-line px-6 py-3 text-sm font-semibold"
                >
                  See live portfolio
                </Link>
              </div>
            </div>
            <div className="rounded-[2rem] bg-[#1d403b] p-6 text-white">
              <div className="rounded-[1.75rem] border border-white/10 bg-white/6 p-5">
                <p className="text-sm uppercase tracking-[0.18em] text-white/65">
                  Quarterly objective
                </p>
                <p className="mt-3 text-3xl font-semibold">
                  KRW 10M recurring revenue
                </p>
                <div className="mt-6 h-3 rounded-full bg-white/12">
                  <div className="h-3 w-[62%] rounded-full bg-[#f6b26b]" />
                </div>
                <p className="mt-3 text-sm text-white/75">62% achieved</p>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] bg-white/8 p-4">
                  <p className="text-sm text-white/65">Public case studies</p>
                  <p className="mt-2 text-3xl font-semibold">3</p>
                </div>
                <div className="rounded-[1.5rem] bg-white/8 p-4">
                  <p className="text-sm text-white/65">Tracked hours</p>
                  <p className="mt-2 text-3xl font-semibold">59</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          {features.map((feature) => (
            <article key={feature} className="shell rounded-[2rem] p-6">
              <p className="eyebrow">Core feature</p>
              <p className="mt-4 text-lg font-semibold leading-7">{feature}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
