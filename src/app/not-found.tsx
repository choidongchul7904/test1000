import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-10">
      <section className="shell w-full max-w-lg rounded-[2.5rem] p-8 text-center">
        <p className="eyebrow">Not found</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          That page is missing.
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">
          Try the dashboard demo or open the sample public portfolio route.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/dashboard"
            className="rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background"
          >
            Dashboard
          </Link>
          <Link
            href="/jiyoon"
            className="rounded-full border border-line px-5 py-3 text-sm font-semibold"
          >
            Portfolio
          </Link>
        </div>
      </section>
    </main>
  );
}
