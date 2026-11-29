import { Router } from "express";
import { asyncHandler } from "../lib/async-handler";
import { AppError } from "../lib/errors";
import { getParam } from "../lib/params";
import { createServices } from "../repositories";

const router = Router();

router.get(
  "/by-name/:name",
  asyncHandler(async (req, res) => {
    const services = createServices();
    const company = await services.companies.findByName(
      getParam(req, "name")
    );
    if (!company) {
      throw AppError.notFound("Perusahaan tidak ditemukan.");
    }
    res.status(200).json({ data: company });
  })
);

export default router;
