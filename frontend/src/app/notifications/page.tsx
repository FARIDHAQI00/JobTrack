import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/service";
import { NotificationList } from "@/features/notifications/notification-list";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { dashboardPathForRole } from "@/lib/auth/access";

export default async function NotificationsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/notifications");
  return <DashboardShell user={user} items={[{ href: dashboardPathForRole(user.role), label: "Dashboard" }]}><NotificationList /></DashboardShell>;
}
