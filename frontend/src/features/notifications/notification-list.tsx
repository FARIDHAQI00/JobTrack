"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { browserApiFetch } from "@/lib/api/browser";
import { jsonRequest } from "@/lib/api/client";
import type { Notification } from "@/lib/api/types";

export function NotificationList() {
  const [items, setItems] = useState<Notification[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const load = useCallback(async () => {
    try { const result = await browserApiFetch<Notification[]>(`/notifications?page=${page}`); setItems(result.data); setTotalPages(Math.max(1, result.meta?.totalPages ?? 1)); setError(""); }
    catch (e) { setError(e instanceof Error ? e.message : "Gagal memuat notifikasi."); }
    finally { setLoading(false); }
  }, [page]);
  useEffect(() => { const initial = window.setTimeout(load, 0); const timer = window.setInterval(load, 30000); window.addEventListener("focus", load); return () => { clearTimeout(initial); clearInterval(timer); window.removeEventListener("focus", load); }; }, [load]);
  async function mark(item?: Notification) {
    if (busy) return;
    setBusy(true);
    try {
      if (!item || !item.read_at) await browserApiFetch(item ? `/notifications/${encodeURIComponent(item.id)}/read` : "/notifications/read-all", jsonRequest("PATCH"));
      await load();
      window.dispatchEvent(new Event("jobtrack:notifications-updated"));
      if (item && /^\/(seeker|employer)(\/|$)/.test(item.link)) router.push(item.link);
    } catch (e) { toast.error(e instanceof Error ? e.message : "Gagal menandai notifikasi."); }
    finally { setBusy(false); }
  }
  return <section className="grid gap-4"><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="font-heading text-3xl font-semibold">Notifikasi</h1><Button variant="outline" onClick={() => mark()} disabled={busy || loading}>Tandai semua dibaca</Button></div>
    {loading ? <p role="status">Memuat notifikasi...</p> : error ? <p role="alert" className="text-destructive">{error} <Button variant="outline" onClick={load}>Coba lagi</Button></p> : items.length === 0 ? <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">Belum ada notifikasi.</p> : <ul className="grid gap-2">{items.map((item) => <li key={item.id}><button disabled={busy} onClick={() => mark(item)} className={`w-full rounded-xl border p-4 text-left hover:bg-muted ${item.read_at ? "bg-card" : "bg-primary/5 border-primary/30"}`}><div className="flex flex-wrap items-center gap-2"><span className="font-medium">{item.title}</span>{!item.read_at && <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">Baru</span>}</div><p className="mt-1 break-words text-sm text-muted-foreground">{item.body}</p><time className="text-xs text-muted-foreground" dateTime={item.created_at}>{new Date(item.created_at).toLocaleString("id-ID")}</time></button></li>)}</ul>}
    <div className="flex items-center gap-3"><Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Sebelumnya</Button><span className="text-sm">{page} / {totalPages}</span><Button variant="outline" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Berikutnya</Button></div>
  </section>;
}
