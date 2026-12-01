"use client";

import { useCallback, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { applyToJobAction } from "@/features/applications/actions";
import { browserApiFetch } from "@/lib/api/browser";
import { jsonRequest } from "@/lib/api/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Hook pengiriman lamaran untuk Job Seeker.
 *
 * Mengelola state pending, pemanggilan server action, toast feedback, dan
 * refresh data (Hooks Pattern).
 *
 * @param jobId ID lowongan yang dilamar.
 * @returns `isPending` dan aksi `apply(coverLetter, onSuccess)`.
 */
export function useApplyToJob(jobId: string) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const apply = useCallback(
    (coverLetter: string, onSuccess?: () => void) => {
      if (isPending) return;
      startTransition(async () => {
        const result = isSupabaseConfigured() ? await browserApiFetch(`/seeker/jobs/${encodeURIComponent(jobId)}/apply`, jsonRequest("POST", { coverLetter: coverLetter.trim() || undefined })).then(() => ({ error: undefined })).catch((e: unknown) => ({ error: e instanceof Error ? e.message : "Gagal melamar." })) : await applyToJobAction(jobId, coverLetter);
        if (result.error) {
          toast.error(result.error);
          return;
        }
        toast.success("Lamaran berhasil dikirim.");
        onSuccess?.();
        router.refresh();
      });
    },
    [jobId, router, isPending]
  );

  return { isPending, apply };
}
