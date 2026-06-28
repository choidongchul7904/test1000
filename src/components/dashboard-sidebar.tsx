import Link from "next/link";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/projects/p-1", label: "Project detail" },
  { href: "/jiyoon", label: "Public portfolio" },
  { href: "/login", label: "Login" },
];

export function DashboardSidebar() {
  return (
    <aside className="shell rounded-[2rem] p-6">
      <p className="eyebrow">SoloWorks</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight">
        Work once. Show it everywhere.
      </h2>
      <nav className="mt-8 space-y-3">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-2xl border border-transparent px-4 py-3 text-sm font-medium text-muted transition hover:border-line hover:bg-white/50 hover:text-foreground"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-8 rounded-[1.5rem] bg-[#133a36] p-5 text-white">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
          Viral loop
        </p>
        <p className="mt-3 text-sm leading-6 text-white/88">
          Every published portfolio includes a subtle Powered by SoloWorks link.
        </p>
      </div>
    </aside>
  );
}
