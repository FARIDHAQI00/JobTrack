import { Router } from "express";
import type { PipelineStage } from "../domain/application";
import { APPLICATION_STATUS_FLOW } from "../domain/status";
import { asyncHandler } from "../lib/async-handler";
import { requireAuth, requireRole } from "../middleware/auth";
import { attachServices } from "../middleware/services";

const router = Router();

router.use(requireAuth, attachServices, requireRole("EMPLOYER"));

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const services = req.services!;
    const userId = req.user!.id;

    const [company, jobs] = await Promise.all([
      services.companies.getByUserId(userId),
      services.jobService.listJobsForEmployer(userId),
    ]);

    const applicants = await services.applications.findByJobIds(
      jobs.map((job) => job.id)
    );
    const jobById = new Map(jobs.map((job) => [job.id, job]));

    const applicantsByJob = jobs.map((job) => ({
      jobId: job.id,
      jobTitle: job.title,
      count: applicants.filter((applicant) => applicant.jobId === job.id)
        .length,
    }));

    const pipeline: PipelineStage[] = APPLICATION_STATUS_FLOW.map((status) => ({
      status,
      count: applicants.filter((applicant) => applicant.status === status)
        .length,
    }));

    const recentApplicants = applicants.slice(0, 5).map((applicant) => ({
      job: applicant.jobId ? (jobById.get(applicant.jobId) ?? null) : null,
      applicant,
    }));

    const interviewApplicants = applicants
      .filter((applicant) => applicant.status === "INTERVIEW")
      .map((applicant) => ({
        job: applicant.jobId ? (jobById.get(applicant.jobId) ?? null) : null,
        applicant,
      }));

    res.status(200).json({
      data: {
        company,
        jobs,
        applicantsByJob,
        stats: {
          activeJobs: jobs.filter((job) => job.status === "OPEN").length,
          totalJobs: jobs.length,
          totalApplicants: applicants.length,
          interviewCount: applicants.filter(
            (applicant) => applicant.status === "INTERVIEW"
          ).length,
          acceptedCount: applicants.filter(
            (applicant) => applicant.status === "ACCEPTED"
          ).length,
        },
        pipeline,
        recentApplicants,
        interviewApplicants,
      },
    });
  })
);

export default router;
