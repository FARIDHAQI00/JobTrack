"use client";
import { useCallback, useEffect, useState } from "react";
import { browserApiFetch } from "@/lib/api/browser";
import type { AppLog } from "@/lib/api/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const initialFilters = { level: "", event: "", search: "", from: "", to: "" };
export function LogViewer() {
  const [filters, setFilters] = useState(initialFilters);
  const [applied, setApplied] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [logs, setLogs] = useState<AppLog[]>([]);
  const [detail, setDetail] = useState<AppLog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: "20" });
      for (const [key, value] of Object.entries(applied)) if (value) params.set(key, key === "from" || key === "to" ? new Date(value + (key === "to" ? "T23:59:59" : "T00:00:00")).toISOString() : value);
      const response = await browserApiFetch<AppLog[]>(`/admin/logs?${params}`);
      setLogs(response.data); setTotal(response.meta?.total ?? response.data.length); setPages(Math.max(1, response.meta?.totalPages ?? 1)); setError("");
    } catch (e) { setError(e instanceof Error ? e.message : "Gagal memuat log."); }
    finally { setLoading(false); }
  }, [applied, page]);
  useEffect(() => { const timer = window.setTimeout(load, 0); return () => window.clearTimeout(timer); }, [load]);
  const average = logs.filter((log) => log.duration_ms !== null);
  const kpis = [["Total hasil filter", total], ["Error (halaman)", logs.filter((log) => log.level === "error").length], ["Warning (halaman)", logs.filter((log) => log.level === "warn").length], ["Rata-rata durasi (halaman)", average.length ? `${Math.round(average.reduce((sum, log) => sum + (log.duration_ms ?? 0), 0) / average.length)} ms` : "—"]];
  return <div className="grid gap-6"><header><h1 className="font-heading text-3xl font-semibold">Application Logs</h1><p className="text-muted-foreground">Pantau aktivitas dan kesalahan backend.</p></header>
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{kpis.map(([label, value]) => <div className="rounded-xl border bg-card p-4" key={label}><p className="text-sm text-muted-foreground">{label}</p><p className="font-heading text-2xl font-semibold">{value}</p></div>)}</section>
    <form className="flex flex-wrap items-end gap-3 rounded-xl border bg-card p-4" onSubmit={(e) => { e.preventDefault(); setPage(1); setApplied({ ...filters }); }}>
      <label className="grid gap-1 text-sm">Level<select className="h-9 rounded-md border bg-background px-3" value={filters.level} onChange={(e) => setFilters({ ...filters, level: e.target.value })}><option value="">Semua</option>{["debug", "info", "warn", "error"].map((level) => <option key={level}>{level}</option>)}</select></label>
      {([['event', 'Event', 'text'], ['search', 'Cari', 'text'], ['from', 'Dari', 'date'], ['to', 'Sampai', 'date']] as const).map(([key, label, type]) => <label className="grid gap-1 text-sm" key={key}>{label}<Input type={type} value={filters[key]} onChange={(e) => setFilters({ ...filters, [key]: e.target.value })} /></label>)}
      <Button type="submit" disabled={loading}>Terapkan</Button><Button type="button" variant="outline" onClick={() => { setFilters(initialFilters); setApplied({ ...initialFilters }); setPage(1); }}>Reset</Button>
    </form>
    {error && <p role="alert" className="text-destructive">{error} <Button variant="outline" onClick={load}>Coba lagi</Button></p>}
    {loading ? <p role="status">Memuat log...</p> : !error && <div className="overflow-x-auto rounded-xl border bg-card"><table className="w-full min-w-[850px] text-left text-sm"><thead className="border-b bg-muted"><tr>{["Waktu", "Level", "Event", "Method", "Path", "Status", "Durasi", "User", "Request ID", "Detail"].map((label) => <th key={label} className="p-3">{label}</th>)}</tr></thead><tbody>{logs.map((log) => <tr key={log.id} className="border-b last:border-0"><td className="p-3 whitespace-nowrap">{new Date(log.created_at).toLocaleString("id-ID")}</td><td className={`p-3 font-semibold ${log.level === "error" ? "text-destructive" : ""}`}>{log.level}</td><td className="p-3">{log.event}</td><td className="p-3">{log.method ?? "—"}</td><td className="p-3 break-all">{log.path ?? "—"}</td><td className="p-3">{log.status_code ?? "—"}</td><td className="p-3">{log.duration_ms ?? "—"}</td><td className="p-3 break-all">{log.user_id ?? "—"}</td><td className="p-3 break-all">{log.request_id ?? "—"}</td><td className="p-3"><Button variant="outline" size="sm" onClick={() => setDetail(log)}>Detail</Button></td></tr>)}</tbody></table>{!logs.length && <p className="p-6 text-center text-muted-foreground">Tidak ada log.</p>}</div>}
    <div className="flex items-center gap-3"><Button variant="outline" disabled={page <= 1 || loading} onClick={() => setPage(page - 1)}>Sebelumnya</Button><span className="text-sm">{page} / {pages}</span><Button variant="outline" disabled={page >= pages || loading} onClick={() => setPage(page + 1)}>Berikutnya</Button></div>
    <Dialog open={!!detail} onOpenChange={(open) => { if (!open) setDetail(null); }}><DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl"><DialogHeader><DialogTitle>{detail?.event}</DialogTitle><DialogDescription>{detail?.message ?? "Detail log"}</DialogDescription></DialogHeader><pre className="max-w-full overflow-auto whitespace-pre-wrap break-all rounded-lg bg-muted p-3 text-xs">{JSON.stringify(detail, null, 2)}</pre></DialogContent></Dialog>
  </div>;
}
