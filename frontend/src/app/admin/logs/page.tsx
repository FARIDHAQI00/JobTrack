import { redirect, notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth/service";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { dashboardPathForRole } from "@/lib/auth/access";
import { LogViewer } from "@/features/logs/log-viewer";

export default async function LogsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/admin/logs");
  if (!user.isAdmin) notFound();
  return <DashboardShell user={user} items={[{ href: dashboardPathForRole(user.role), label: "Dashboard" }, { href: "/admin/logs", label: "Logs" }]}><LogViewer /></DashboardShell>;
}
