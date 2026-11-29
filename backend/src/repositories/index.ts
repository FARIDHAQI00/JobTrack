import type { SupabaseClient } from "@supabase/supabase-js";
import { createAnonClient, createUserClient } from "../lib/supabase";
import { ApplicationService } from "../services/application-service";
import { JobService } from "../services/job-service";
import type { ApplicationRepository } from "./application-repository";
import type { CompanyRepository } from "./company-repository";
import type { JobRepository } from "./job-repository";
import type { SavedJobRepository } from "./saved-job-repository";
import type { SeekerProfileRepository } from "./seeker-profile-repository";
import { SupabaseApplicationRepository } from "./supabase/application-repository";
import { SupabaseCompanyRepository } from "./supabase/company-repository";
import { SupabaseJobRepository } from "./supabase/job-repository";
import { SupabaseSavedJobRepository } from "./supabase/saved-job-repository";
import { SupabaseSeekerProfileRepository } from "./supabase/seeker-profile-repository";

export interface Services {
  supabase: SupabaseClient;
  jobs: JobRepository;
  applications: ApplicationRepository;
  companies: CompanyRepository;
  savedJobs: SavedJobRepository;
  seekerProfiles: SeekerProfileRepository;
  jobService: JobService;
  applicationService: ApplicationService;
}

/**
 * Factory service backend.
 *
 * - Dengan access token: client user, RLS aktif.
 * - Tanpa access token: client anon untuk endpoint publik.
 */
export function createServices(accessToken?: string): Services {
  const supabase = accessToken
    ? createUserClient(accessToken)
    : createAnonClient();

  const jobs = new SupabaseJobRepository(supabase);
  const applications = new SupabaseApplicationRepository(supabase);
  const companies = new SupabaseCompanyRepository(supabase);
  const savedJobs = new SupabaseSavedJobRepository(supabase);
  const seekerProfiles = new SupabaseSeekerProfileRepository(supabase);

  return {
    supabase,
    jobs,
    applications,
    companies,
    savedJobs,
    seekerProfiles,
    jobService: new JobService(jobs, companies),
    applicationService: new ApplicationService(
      applications,
      jobs,
      companies
    ),
  };
}
