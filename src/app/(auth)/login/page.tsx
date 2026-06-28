import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-10">
      <section className="shell w-full max-w-xl rounded-[2.5rem] p-8 sm:p-10">
        <p className="eyebrow">Authentication</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          Connect Google and start shipping in one place.
        </h1>
        <p className="mt-5 text-base leading-7 text-muted">
          This starter is wired for Supabase Auth. Add your Supabase keys in
          `.env.local`, enable Google in the Supabase dashboard, then replace
          this placeholder button with the provider login action.
        </p>
        <div className="mt-8 rounded-[2rem] border border-dashed border-line bg-white/55 p-5">
          <p className="text-sm font-semibold">Next implementation step</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            Trigger{" "}
            <code className="rounded bg-black/6 px-1.5 py-0.5 font-mono text-xs">
              supabase.auth.signInWithOAuth({`{ provider: "google" }`})
            </code>{" "}
            from a client component.
          </p>
        </div>
        <div className="mt-8 flex gap-3">
          <button className="rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background">
            Continue with Google
          </button>
          <Link
            href="/dashboard"
            className="rounded-full border border-line px-5 py-3 text-sm font-semibold"
          >
            View demo
          </Link>
        </div>
      </section>
    </main>
  );
}
