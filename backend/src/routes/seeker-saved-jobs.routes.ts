import { Router } from "express";
import { asyncHandler } from "../lib/async-handler";
import { getParam } from "../lib/params";
import { requireAuth, requireRole } from "../middleware/auth";
import { attachServices } from "../middleware/services";

const router = Router();

router.use(requireAuth, attachServices, requireRole("JOB_SEEKER"));

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const jobs = await req.services!.savedJobs.listBySeeker(req.user!.id);
    res.status(200).json({ data: jobs });
  })
);

router.get(
  "/:jobId",
  asyncHandler(async (req, res) => {
    const saved = await req.services!.savedJobs.isSaved(
      req.user!.id,
      getParam(req, "jobId")
    );
    res.status(200).json({ data: { saved } });
  })
);

router.post(
  "/:jobId",
  asyncHandler(async (req, res) => {
    await req.services!.savedJobs.add(
      req.user!.id,
      getParam(req, "jobId")
    );
    res.status(201).json({ data: { saved: true } });
  })
);

router.delete(
  "/:jobId",
  asyncHandler(async (req, res) => {
    await req.services!.savedJobs.remove(
      req.user!.id,
      getParam(req, "jobId")
    );
    res.status(200).json({ data: { saved: false } });
  })
);

export default router;
