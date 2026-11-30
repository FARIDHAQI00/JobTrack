import { Router } from "express";
import { asyncHandler } from "../lib/async-handler";
import { requireAuth, requireRole } from "../middleware/auth";
import { attachServices } from "../middleware/services";
import { validate } from "../middleware/validate";
import {
  applicationQuerySchema,
  type ApplicationQuery,
} from "../schemas/application.schema";

const router = Router();

router.use(requireAuth, attachServices, requireRole("JOB_SEEKER"));

router.get(
  "/",
  validate(applicationQuerySchema, "query"),
  asyncHandler(async (req, res) => {
    const query = res.locals.validatedQuery as ApplicationQuery;
    const applications =
      await req.services!.applicationService.listMyApplications(req.user!.id);
    const data = query.status
      ? applications.filter((application) => application.status === query.status)
      : applications;

    res.status(200).json({ data });
  })
);

export default router;
