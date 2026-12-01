"use client";
import { useCallback, useEffect, useState } from "react";
import { Bell } from "lucide-react";
import Link from "next/link";
import { browserApiFetch } from "@/lib/api/browser";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function NotificationBell() {
  const [count, setCount] = useState(0);
  const refresh = useCallback(async () => {
    try { setCount((await browserApiFetch<{ count: number }>("/notifications/unread-count")).data.count); }
    catch { /* Header remains usable while the API is unavailable. */ }
  }, []);
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const initial = window.setTimeout(refresh, 0); const timer = window.setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    window.addEventListener("jobtrack:notifications-updated", refresh);
    return () => { window.clearTimeout(initial); window.clearInterval(timer); window.removeEventListener("focus", refresh); window.removeEventListener("jobtrack:notifications-updated", refresh); };
  }, [refresh]);
  if (!isSupabaseConfigured()) return null;
  return <Link href="/notifications" aria-label={`Notifikasi, ${count} belum dibaca`} className="relative grid size-10 place-items-center rounded-full border hover:bg-muted focus-visible:ring-2"><Bell className="size-5" aria-hidden="true" />{count > 0 && <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-primary px-1 text-center text-xs font-semibold text-primary-foreground">{count > 99 ? "99+" : count}</span>}</Link>;
}
