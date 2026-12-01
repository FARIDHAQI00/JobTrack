import { isSupabaseConfigured } from "@/lib/supabase/config";
import { ApplicationService } from "@/services/application-service";
import { JobService } from "@/services/job-service";
import { apiApplications, apiCompanies, apiEmployerJobs, apiJobs, apiProfiles, apiSaved } from "@/lib/api/data";
import { MockApplicationRepository } from "./mock/mock-application-repository";
import { MockCompanyRepository } from "./mock/mock-company-repository";
import { MockJobRepository } from "./mock/mock-job-repository";
import { MockSavedJobRepository } from "./mock/mock-saved-job-repository";
import { MockSeekerProfileRepository } from "./mock/mock-seeker-profile-repository";

/**
 * Factory repository (architecture.md §8).
 *
 * Supabase aktif bila environment tersedia; selain itu memakai mock
 * sehingga UI tetap berjalan tanpa backend.
 */
export function getJobRepository() {
  return isSupabaseConfigured()
    ? apiJobs
    : new MockJobRepository();
}

export function getSavedJobRepository() {
  return isSupabaseConfigured()
    ? apiSaved
    : new MockSavedJobRepository();
}

export function getSeekerProfileRepository() {
  return isSupabaseConfigured()
    ? apiProfiles
    : new MockSeekerProfileRepository();
}

export function getCompanyRepository() {
  return isSupabaseConfigured()
    ? apiCompanies
    : new MockCompanyRepository();
}

export function getApplicationService() {
  return isSupabaseConfigured() ? apiApplications : new ApplicationService(new MockApplicationRepository(), new MockJobRepository(), new MockCompanyRepository());
}

export function getJobService() {
  return isSupabaseConfigured() ? apiEmployerJobs : new JobService(new MockJobRepository(), new MockCompanyRepository());
}
