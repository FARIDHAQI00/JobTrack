import { Router } from "express";
import { asyncHandler } from "../lib/async-handler";
import { AppError } from "../lib/errors";
import { logger } from "../lib/logger";
import { getParam, isGuid } from "../lib/params";
import { requireAuth, requireRole } from "../middleware/auth";
import { attachServices } from "../middleware/services";
import { validate } from "../middleware/validate";
import { jobInputSchema, type JobInputBody } from "../schemas/job.schema";

const router = Router();

router.use(requireAuth, attachServices, requireRole("EMPLOYER"));
router.param("id", (_req, _res, next, id) => {
  if (!isGuid(id)) {
    next(AppError.notFound("Lowongan tidak ditemukan."));
    return;
  }
  next();
});

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const jobs = await req.services!.jobService.listJobsForEmployer(
      req.user!.id
    );
    res.status(200).json({ data: jobs });
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const job = await req.services!.jobService.getOwnedJob(
      req.user!.id,
      getParam(req, "id")
    );
    if (!job) {
      throw AppError.notFound("Lowongan tidak ditemukan.");
    }
    res.status(200).json({ data: job });
  })
);

router.get(
  "/:id/applicants",
  asyncHandler(async (req, res) => {
    const result =
      await req.services!.applicationService.listApplicantsForJob(
        req.user!.id,
        getParam(req, "id")
      );
    if (!result.ok) {
      throw AppError.notFound(result.error);
    }
    res.status(200).json({ data: result.applicants });
  })
);

router.post(
  "/",
  validate(jobInputSchema),
  asyncHandler(async (req, res) => {
    const body = req.body as JobInputBody;
    const result = await req.services!.jobService.createJob(
      req.user!.id,
      body
    );
    if (!result.ok) {
      throw AppError.badRequest(result.error);
    }
    logger.info("job.created", undefined, {
      requestId: req.requestId,
      userId: req.user!.id,
      role: req.user!.role,
      metadata: { jobId: result.job.id, title: result.job.title },
    });
    res.status(201).json({ data: result.job });
  })
);

router.patch(
  "/:id",
  validate(jobInputSchema),
  asyncHandler(async (req, res) => {
    const body = req.body as JobInputBody;
    const result = await req.services!.jobService.updateJob(
      req.user!.id,
      getParam(req, "id"),
      body
    );
    if (!result.ok) {
      throw AppError.notFound(result.error);
    }
    logger.info("job.updated", undefined, {
      requestId: req.requestId,
      userId: req.user!.id,
      role: req.user!.role,
      metadata: { jobId: result.job.id },
    });
    res.status(200).json({ data: result.job });
  })
);

router.post(
  "/:id/close",
  asyncHandler(async (req, res) => {
    const result = await req.services!.jobService.closeJob(
      req.user!.id,
      getParam(req, "id")
    );
    if (!result.ok) {
      throw AppError.notFound(result.error);
    }
    logger.info("job.closed", undefined, {
      requestId: req.requestId,
      userId: req.user!.id,
      role: req.user!.role,
      metadata: { jobId: result.job.id },
    });
    res.status(200).json({ data: result.job });
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const result = await req.services!.jobService.deleteJob(
      req.user!.id,
      getParam(req, "id")
    );
    if (!result.ok) {
      throw AppError.notFound(result.error);
    }
    logger.info("job.deleted", undefined, {
      requestId: req.requestId,
      userId: req.user!.id,
      role: req.user!.role,
      metadata: { jobId: getParam(req, "id") },
    });
    res.status(200).json({ data: { deleted: true } });
  })
);

export default router;
