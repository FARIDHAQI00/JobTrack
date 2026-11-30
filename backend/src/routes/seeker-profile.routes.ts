import { Router } from "express";
import { asyncHandler } from "../lib/async-handler";
import { requireAuth, requireRole } from "../middleware/auth";
import { attachServices } from "../middleware/services";
import { validate } from "../middleware/validate";
import {
  seekerProfileSchema,
  type SeekerProfileBody,
} from "../schemas/profile.schema";

const router = Router();

router.use(requireAuth, attachServices, requireRole("JOB_SEEKER"));

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const profile = await req.services!.seekerProfiles.getByUserId(
      req.user!.id
    );
    res.status(200).json({ data: { profile } });
  })
);

router.put(
  "/",
  validate(seekerProfileSchema),
  asyncHandler(async (req, res) => {
    const body = req.body as SeekerProfileBody;
    const profile = await req.services!.seekerProfiles.upsert(
      req.user!.id,
      body
    );
    res.status(200).json({ data: { profile } });
  })
);

export default router;
