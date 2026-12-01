"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { browserApiFetch } from "@/lib/api/browser";
import { jsonRequest } from "@/lib/api/client";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type CV = { fileName: string; size: number; updatedAt: string; signedUrl: string };
export function validateCv(file: Pick<File, "name" | "type" | "size">): string | null {
  if (file.type !== "application/pdf" || !/\.pdf$/i.test(file.name)) return "Pilih file PDF.";
  if (file.size <= 0 || file.size > 5 * 1024 * 1024) return "Ukuran file maksimal 5 MB.";
  return null;
}
export function CvUpload() {
  const [cv, setCv] = useState<CV | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [inputKey, setInputKey] = useState(0);
  const load = useCallback(async () => {
    try { setCv((await browserApiFetch<CV | null>("/seeker/profile/cv")).data); }
    catch (e) { setError(e instanceof Error ? e.message : "Gagal memuat CV."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { if (isSupabaseConfigured()) { const timer = window.setTimeout(load, 0); return () => window.clearTimeout(timer); } }, [load]);
  if (!isSupabaseConfigured()) return <p className="text-sm text-muted-foreground">Upload CV tersedia setelah Supabase dikonfigurasi.</p>;
  async function upload() {
    if (!file || busy) return;
    const validation = validateCv(file);
    if (validation) { setError(validation); return; }
    setBusy(true); setError("");
    try {
      const body = { fileName: file.name, contentType: file.type, size: file.size };
      const { data } = await browserApiFetch<{ path: string; token: string }>("/seeker/profile/cv/upload-url", jsonRequest("POST", body));
      const result = await createClient().storage.from("cvs").uploadToSignedUrl(data.path, data.token, file, { contentType: file.type });
      if (result.error) throw result.error;
      await browserApiFetch("/seeker/profile/cv", jsonRequest("PUT", { ...body, path: data.path }));
      setFile(null); setInputKey((key) => key + 1); await load(); toast.success("CV berhasil disimpan.");
    } catch (e) { setError(e instanceof Error ? e.message : "Upload CV gagal."); }
    finally { setBusy(false); }
  }
  async function download() {
    setBusy(true); setError("");
    try {
      const { data } = await browserApiFetch<CV | null>("/seeker/profile/cv");
      if (!data) throw new Error("Belum ada CV.");
      window.location.assign(data.signedUrl);
    } catch (e) { setError(e instanceof Error ? e.message : "Gagal mengunduh CV."); }
    finally { setBusy(false); }
  }
  async function remove() {
    if (!window.confirm("Hapus CV yang tersimpan?")) return;
    setBusy(true); setError("");
    try { await browserApiFetch("/seeker/profile/cv", jsonRequest("DELETE")); setCv(null); toast.success("CV dihapus."); }
    catch (e) { setError(e instanceof Error ? e.message : "Gagal menghapus CV."); }
    finally { setBusy(false); }
  }
  return <div className="grid gap-3">
    {loading ? <p role="status">Memuat CV...</p> : cv ? <div className="grid gap-2 rounded-lg border p-3"><p className="break-all font-medium">{cv.fileName}</p><p className="text-xs text-muted-foreground">{Math.ceil(cv.size / 1024)} KB · {new Date(cv.updatedAt).toLocaleDateString("id-ID")}</p><div className="flex flex-wrap gap-2"><Button variant="outline" onClick={download} disabled={busy}>Unduh</Button><Button variant="destructive" onClick={remove} disabled={busy}>Hapus</Button></div></div> : <p className="text-sm text-muted-foreground">Belum ada CV.</p>}
    <label htmlFor="cv-file" className="text-sm font-medium">{cv ? "Ganti CV (PDF)" : "Unggah CV (PDF)"}</label>
    <Input key={inputKey} id="cv-file" type="file" accept="application/pdf,.pdf" disabled={busy} onChange={(event) => {const selected = event.target.files?.[0] ?? null; setFile(selected); setError(selected ? validateCv(selected) ?? "" : ""); }} />
    <p className="text-xs text-muted-foreground">Maksimal 5 MB. Simpan profil terlebih dahulu.</p>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <Button type="button" disabled={busy || !file || !!(file && validateCv(file))} onClick={upload}>{busy ? "Memproses..." : "Simpan CV"}</Button>
  </div>;
}
