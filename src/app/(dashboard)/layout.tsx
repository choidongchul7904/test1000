import { DashboardSidebar } from "@/components/dashboard-sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen px-6 py-8 sm:px-10 lg:px-14">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[290px_1fr]">
        <DashboardSidebar />
        <div>{children}</div>
      </div>
    </div>
  );
}
