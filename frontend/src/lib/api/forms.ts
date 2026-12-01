import { browserApiFetch } from "./browser";
import { jsonRequest } from "./client";
import { normalizeWebsite } from "@/domain/company";

const field = (data: FormData, key: string) => String(data.get(key) ?? "").trim();
const optional = (data: FormData, key: string) => field(data, key) || undefined;
const number = (data: FormData, key: string) => {
  const value = field(data, key);
  if (!value) return undefined;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 0) throw new Error("Gaji harus berupa bilangan bulat positif.");
  return parsed;
};
export const apiErrorMessage = (error: unknown) => error instanceof Error ? error.message : "Permintaan gagal. Coba lagi.";
export async function updateSeekerProfile(data: FormData) {
  await browserApiFetch("/seeker/profile", jsonRequest("PUT", { fullName: field(data,"fullName"), headline: optional(data,"headline"), bio: optional(data,"bio"), location: optional(data,"location"), phone: optional(data,"phone") }));
}
export async function updateEmployerProfile(data: FormData) {
  await browserApiFetch("/employer/profile", jsonRequest("PUT", { name: field(data,"name"), description: optional(data,"description"), location: optional(data,"location"), website: normalizeWebsite(optional(data,"website")) }));
}
export async function submitEmployerJob(data: FormData, id?: string) {
  const salaryMin=number(data,"salaryMin"), salaryMax=number(data,"salaryMax");
  if (salaryMin !== undefined && salaryMax !== undefined && salaryMin > salaryMax) throw new Error("Gaji minimum tidak boleh lebih besar dari gaji maksimum.");
  await browserApiFetch(id ? `/employer/jobs/${encodeURIComponent(id)}` : "/employer/jobs", jsonRequest(id ? "PATCH" : "POST", { title: field(data,"title"), description: field(data,"description"), qualifications: optional(data,"qualifications"), category: field(data,"category"), location: field(data,"location"), employmentType: field(data,"employmentType"), salaryMin, salaryMax }));
}
