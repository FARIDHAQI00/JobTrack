import { Router } from "express";
import { AppError } from "../lib/errors";
import { asyncHandler } from "../lib/async-handler";
import { getParam, isGuid } from "../lib/params";
import { createServices } from "../repositories";
import { jobQuerySchema, type JobQuery } from "../schemas/job.schema";
import { validate } from "../middleware/validate";

const router = Router();

router.get(
  "/",
  validate(jobQuerySchema, "query"),
  asyncHandler(async (_req, res) => {
    const query = res.locals.validatedQuery as JobQuery;
    const services = createServices();
    const jobs = await services.jobs.findAll({
      query: query.q,
      category: query.category,
      location: query.location,
      employmentType: query.employmentType,
      status: query.status ?? "OPEN",
    });

    const total = jobs.length;
    const start = (query.page - 1) * query.limit;
    const data = jobs.slice(start, start + query.limit);

    res.status(200).json({
      data,
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.ceil(total / query.limit),
      },
    });
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const id = getParam(req, "id");
    if (!isGuid(id)) {
      throw AppError.notFound("Lowongan tidak ditemukan.");
    }
    const services = createServices();
    const job = await services.jobs.findById(id);
    if (!job) {
      throw AppError.notFound("Lowongan tidak ditemukan.");
    }
    res.status(200).json({ data: job });
  })
);

export default router;
