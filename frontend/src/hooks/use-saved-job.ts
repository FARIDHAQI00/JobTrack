"use client";

import { useCallback, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { toggleSavedJobAction } from "@/features/jobs/actions";
import { browserApiFetch } from "@/lib/api/browser";
import { jsonRequest } from "@/lib/api/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Hook toggle simpan/hapus lowongan untuk Job Seeker.
 *
 * Mengenkapsulasi state lokal, server action, toast feedback, dan refresh
 * data sehingga komponen hanya fokus pada tampilan (Hooks Pattern).
 *
 * @param jobId ID lowongan.
 * @param initialSaved Kondisi tersimpan awal dari server.
 * @returns State `saved`, `isPending`, dan aksi `toggle`.
 */
export function useSavedJobToggle(jobId: string, initialSaved = false) {
  const [saved, setSaved] = useState(initialSaved);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const toggle = useCallback(() => {
    if (isPending) return;
    startTransition(async () => {
      if (isSupabaseConfigured()) {
        const previous = saved;
        setSaved(!previous);
        try {
          const { data } = await browserApiFetch<{ saved: boolean }>(`/seeker/saved-jobs/${encodeURIComponent(jobId)}`, jsonRequest(previous ? "DELETE" : "POST"));
          setSaved(data.saved);
          toast.success(data.saved ? "Lowongan disimpan." : "Lowongan dihapus dari simpanan.");
          router.refresh();
        } catch (e) { setSaved(previous); toast.error(e instanceof Error ? e.message : "Gagal menyimpan lowongan."); }
        return;
      }
      const result = await toggleSavedJobAction(jobId);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      const nextSaved = Boolean(result.saved);
      setSaved(nextSaved);
      toast.success(
        nextSaved ? "Lowongan disimpan." : "Lowongan dihapus dari simpanan."
      );
      router.refresh();
    });
  }, [jobId, router, saved, isPending]);

  return { saved, isPending, toggle };
}
