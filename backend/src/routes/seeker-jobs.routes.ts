import { Router } from "express";
import { asyncHandler } from "../lib/async-handler";
import { AppError } from "../lib/errors";
import { getParam } from "../lib/params";
import { requireAuth, requireRole } from "../middleware/auth";
import { attachServices } from "../middleware/services";
import { validate } from "../middleware/validate";
import { applySchema, type ApplyBody } from "../schemas/application.schema";

const router = Router();

router.use(requireAuth, attachServices, requireRole("JOB_SEEKER"));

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

    res.status(201).json({ data: { applied: true } });
  })
);

export default router;
