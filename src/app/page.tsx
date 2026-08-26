import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { DashboardShell } from "@/components/DashboardShell";

export default function Home() {
  return (
    <div className="flex h-screen w-full bg-[#070c17] text-white">
      <Sidebar />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <Topbar />
        <div className="min-h-0 flex-1">
          <DashboardShell />
        </div>
      </div>
    </div>
  );
}
