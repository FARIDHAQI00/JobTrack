import { Router } from "express";
import { seekerProfileCompleteness } from "../domain/seeker-profile";
import { asyncHandler } from "../lib/async-handler";
import { requireAuth, requireRole } from "../middleware/auth";
import { attachServices } from "../middleware/services";

const router = Router();

router.use(requireAuth, attachServices, requireRole("JOB_SEEKER"));

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const services = req.services!;
    const userId = req.user!.id;

    const [applications, savedJobs, profile, openJobs] = await Promise.all([
      services.applicationService.listMyApplications(userId),
      services.savedJobs.listBySeeker(userId),
      services.seekerProfiles.getByUserId(userId),
      services.jobs.findAll({ status: "OPEN" }),
    ]);

    const appliedJobIds = new Set(
      applications.map((application) => application.jobId)
    );
    const recommendedJobs = openJobs
      .filter((job) => !appliedJobIds.has(job.id))
      .slice(0, 3);

    const interviewCount = applications.filter(
      (application) => application.status === "INTERVIEW"
    ).length;

    res.status(200).json({
      data: {
        profile,
        profileCompleteness: seekerProfileCompleteness(profile),
        stats: {
          totalApplications: applications.length,
          interviewCount,
          savedJobsCount: savedJobs.length,
        },
        latestApplication: applications[0] ?? null,
        applications,
        savedJobs,
        recommendedJobs,
      },
    });
  })
);

export default router;
