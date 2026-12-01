import { Router } from "express";
import { asyncHandler } from "../lib/async-handler";
import { AppError } from "../lib/errors";
import { logger } from "../lib/logger";
import { getParam, isGuid } from "../lib/params";
import { requireAuth, requireRole } from "../middleware/auth";
import { attachServices } from "../middleware/services";
import { validate } from "../middleware/validate";
import {
  updateApplicationStatusSchema,
  type UpdateApplicationStatusBody,
} from "../schemas/application.schema";

const router = Router();

router.use(requireAuth, attachServices, requireRole("EMPLOYER"));
router.param("id", (_req, _res, next, id) => {
  if (!isGuid(id)) {
    next(AppError.notFound("Lamaran tidak ditemukan."));
    return;
  }
  next();
});

router.patch(
  "/:id/status",
  validate(updateApplicationStatusSchema),
  asyncHandler(async (req, res) => {
    const body = req.body as UpdateApplicationStatusBody;
    const result =
      await req.services!.applicationService.updateStatusForEmployer(
        req.user!.id,
        getParam(req, "id"),
        body.status
      );

    if (!result.ok) {
      if (result.error.includes("tidak ditemukan")) {
        throw AppError.notFound(result.error);
      }
      throw AppError.badRequest(result.error);
    }

    logger.info("application.status_changed", undefined, {
      requestId: req.requestId,
      userId: req.user!.id,
      role: req.user!.role,
      metadata: {
        applicationId: getParam(req, "id"),
        status: body.status,
      },
    });
    res.status(200).json({ data: { updated: true } });
  })
);

export default router;
