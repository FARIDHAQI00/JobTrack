import { Router } from "express";
import { normalizeWebsite } from "../domain/company";
import { asyncHandler } from "../lib/async-handler";
import { requireAuth, requireRole } from "../middleware/auth";
import { attachServices } from "../middleware/services";
import { validate } from "../middleware/validate";
import {
  companyProfileSchema,
  type CompanyProfileBody,
} from "../schemas/profile.schema";

const router = Router();

router.use(requireAuth, attachServices, requireRole("EMPLOYER"));

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const company = await req.services!.companies.getByUserId(req.user!.id);
    res.status(200).json({ data: { company } });
  })
);

router.put(
  "/",
  validate(companyProfileSchema),
  asyncHandler(async (req, res) => {
    const body = req.body as CompanyProfileBody;
    const company = await req.services!.companies.upsert(req.user!.id, {
      name: body.name,
      description: body.description,
      location: body.location,
      website: normalizeWebsite(body.website),
    });
    res.status(200).json({ data: { company } });
  })
);

export default router;
