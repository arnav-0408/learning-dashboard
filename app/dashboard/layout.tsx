import { Sidebar } from "@/components/layout/Sidebar";
import { MobileNav } from "@/components/layout/MobileNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-bg-void">
      {/* Desktop collapsible sidebar */}
      <Sidebar />

      {/* Scrollable content area */}
      <main className="flex-1 overflow-y-auto min-h-screen pb-24 md:pb-0">
        {children}
      </main>

      {/* Mobile bottom nav — hidden on md+ */}
      <MobileNav />
    </div>
  );
}
