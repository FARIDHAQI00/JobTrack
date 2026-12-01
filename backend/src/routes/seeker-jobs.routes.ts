import { Router } from "express";
import { asyncHandler } from "../lib/async-handler";
import { AppError } from "../lib/errors";
import { logger } from "../lib/logger";
import { getParam, isGuid } from "../lib/params";
import { requireAuth, requireRole } from "../middleware/auth";
import { attachServices } from "../middleware/services";
import { validate } from "../middleware/validate";
import { applySchema, type ApplyBody } from "../schemas/application.schema";

const router = Router();

router.use(requireAuth, attachServices, requireRole("JOB_SEEKER"));
router.param("id", (_req, _res, next, id) => {
  if (!isGuid(id)) {
    next(AppError.notFound("Lowongan tidak ditemukan."));
    return;
  }
  next();
});

router.post(
  "/:id/apply",
  validate(applySchema),
  asyncHandler(async (req, res) => {
    const body = req.body as ApplyBody;
    const result = await req.services!.applicationService.applyToJob(
      getParam(req, "id"),
      req.user!.id,
      body.coverLetter
    );

    if (!result.ok) {
      if (result.error.includes("sudah melamar")) {
        throw AppError.conflict(result.error);
      }
      throw AppError.badRequest(result.error);
    }

    logger.info("application.created", undefined, {
      requestId: req.requestId,
      userId: req.user!.id,
      role: req.user!.role,
      metadata: { jobId: getParam(req, "id") },
    });
    res.status(201).json({ data: { applied: true } });
  })
);

export default router;
