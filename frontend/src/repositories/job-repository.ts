import type { Job, JobFilters } from "@/domain/job";

export type JobDraft = Omit<Job, "id">;

/**
 * Kontrak akses data lowongan (backend.md §5).
 *
 * Implementasi:
 * - MockJobRepository (Sprint 1, tanpa backend)
 * - REST API untuk mode Supabase (UAS, melalui lib/api/data.ts).
 */
export interface JobRepository {
  findAll(filters?: JobFilters): Promise<Job[]>;
  findById(id: string): Promise<Job | null>;
  create(draft: JobDraft): Promise<Job>;
  update(id: string, patch: Partial<JobDraft>): Promise<Job>;
  close(id: string): Promise<Job>;
  delete(id: string): Promise<void>;
}
