export type Notification = { id: string; type: string; title: string; body: string; link: string; read_at: string | null; created_at: string };
export type AppLog = { id: string; level: string; event: string; message: string | null; method: string | null; path: string | null; status_code: number | null; duration_ms: number | null; user_id: string | null; request_id: string | null; created_at: string; stack: string | null; metadata: unknown };
import type { Job } from "@/domain/job";
import type { Applicant, ApplicationSummary, PipelineStage } from "@/domain/application";
import type { Company } from "@/domain/company";
import type { SeekerProfile } from "@/domain/seeker-profile";
export type SeekerDashboard = { profile: SeekerProfile | null; profileCompleteness: number; stats: { totalApplications: number; interviewCount: number; savedJobsCount: number }; applications: ApplicationSummary[]; savedJobs: Job[]; latestApplication: ApplicationSummary | null; recommendedJobs: Job[] };
export type EmployerDashboard = { company: Company | null; jobs: Job[]; applicantsByJob: { jobId: string; jobTitle: string; count: number }[]; stats: { activeJobs: number; totalJobs: number; totalApplicants: number; interviewCount: number; acceptedCount: number }; pipeline: PipelineStage[]; recentApplicants: { job: Job | null; applicant: Applicant }[]; interviewApplicants: { job: Job | null; applicant: Applicant }[] };
