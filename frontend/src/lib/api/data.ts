import type { Job, JobFilters, JobInput } from "@/domain/job";
import type { Applicant, ApplicationSummary } from "@/domain/application";
import type { Company, CompanyInput } from "@/domain/company";
import type { SeekerProfile, SeekerProfileInput } from "@/domain/seeker-profile";
import type { ApplicationStatus } from "@/domain/status";
import { ApiError, jsonRequest } from "./client";
import { serverApiFetch } from "./server";

const idPath = encodeURIComponent;
const get = async <T>(path: string, authenticated = true) => (await serverApiFetch<T>(path, {}, authenticated)).data;
const mutate = async <T>(path: string, method: string, body?: unknown) => (await serverApiFetch<T>(path, jsonRequest(method, body))).data;
async function nullable<T>(request: Promise<T>): Promise<T | null> {
  try { return await request; } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
async function result<T extends object>(request: () => Promise<T>): Promise<({ ok: true } & T) | { ok: false; error: string }> {
  try { return { ok: true, ...(await request()) }; } catch (error) {
    return { ok: false, error: error instanceof ApiError ? error.message : "Permintaan gagal. Coba lagi." };
  }
}
export async function listJobs(filters: JobFilters = {}): Promise<Job[]> {
  const params = new URLSearchParams({ limit: "50" });
  const { query, ...rest } = filters;
  if (query) params.set("q", query);
  for (const [key, value] of Object.entries(rest)) if (value) params.set(key, value);
  const first = await serverApiFetch<Job[]>(`/jobs?${params}`, {}, false);
  const jobs = [...first.data];
  for (let page = 2; page <= (first.meta?.totalPages ?? 1); page++) {
    params.set("page", String(page));
    jobs.push(...await get<Job[]>(`/jobs?${params}`, false));
  }
  return jobs;
}
export async function listJobsPage(filters: JobFilters = {}, page = 1, limit = 9) {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  const { query, ...rest } = filters;
  if (query) params.set("q", query);
  for (const [key, value] of Object.entries(rest)) if (value) params.set(key, value);
  return serverApiFetch<Job[]>(`/jobs?${params}`, {}, false);
}
export const apiJobs = {
  findAll: listJobs,
  findById: (id: string) => nullable(get<Job>(`/jobs/${idPath(id)}`, false)),
};
export const apiCompanies = {
  getByUserId: async (userId: string) => { void userId; return (await get<{ company: Company | null }>("/employer/profile")).company; },
  findByName: (name: string) => nullable(get<Company>(`/companies/by-name/${idPath(name)}`, false)),
  upsert: async (_userId: string, input: CompanyInput) => (await mutate<{ company: Company }>("/employer/profile", "PUT", input)).company,
};
export const apiProfiles = {
  getByUserId: async (userId: string) => { void userId; return (await get<{ profile: SeekerProfile | null }>("/seeker/profile")).profile; },
  upsert: async (_userId: string, input: SeekerProfileInput) => (await mutate<{ profile: SeekerProfile }>("/seeker/profile", "PUT", input)).profile,
};
export const apiSaved = {
  listBySeeker: (userId: string) => { void userId; return get<Job[]>("/seeker/saved-jobs"); },
  isSaved: async (_userId: string, id: string) => (await get<{ saved: boolean }>(`/seeker/saved-jobs/${idPath(id)}`)).saved,
  add: async (_userId: string, id: string) => { await mutate(`/seeker/saved-jobs/${idPath(id)}`, "POST"); },
  remove: async (_userId: string, id: string) => { await mutate(`/seeker/saved-jobs/${idPath(id)}`, "DELETE"); },
};
export const apiEmployerJobs = {
  listJobsForEmployer: (userId: string) => { void userId; return get<Job[]>("/employer/jobs"); },
  getOwnedJob: (_userId: string, id: string) => nullable(get<Job>(`/employer/jobs/${idPath(id)}`)),
  createJob: (_userId: string, input: JobInput) => result(async () => ({ job: await mutate<Job>("/employer/jobs", "POST", input) })),
  updateJob: (_userId: string, id: string, input: JobInput) => result(async () => ({ job: await mutate<Job>(`/employer/jobs/${idPath(id)}`, "PATCH", input) })),
  closeJob: (_userId: string, id: string) => result(async () => ({ job: await mutate<Job>(`/employer/jobs/${idPath(id)}/close`, "POST") })),
  deleteJob: (_userId: string, id: string) => result(async () => { await mutate(`/employer/jobs/${idPath(id)}`, "DELETE"); return {}; }),
};
export const apiApplications = {
  listMyApplications: (userId: string) => { void userId; return get<ApplicationSummary[]>("/seeker/applications"); },
  applyToJob: (id: string, _userId: string, coverLetter?: string) => result(async () => { await mutate(`/seeker/jobs/${idPath(id)}/apply`, "POST", { coverLetter }); return {}; }),
  listApplicantsForJob: (_userId: string, id: string) => result(async () => ({ applicants: await get<Applicant[]>(`/employer/jobs/${idPath(id)}/applicants`) })),
  updateStatusForEmployer: (_userId: string, id: string, status: ApplicationStatus) => result(async () => { await mutate(`/employer/applications/${idPath(id)}/status`, "PATCH", { status }); return {}; }),
};
