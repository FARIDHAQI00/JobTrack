import { Router } from "express";
import { asyncHandler } from "../lib/async-handler";
import { AppError } from "../lib/errors";
import { getParam } from "../lib/params";
import { createAdminClient } from "../lib/supabase";
import { requireAdmin, requireAuth } from "../middleware/auth";
import { validate } from "../middleware/validate";
import {
  logCleanupSchema,
  logQuerySchema,
  type LogQuery,
} from "../schemas/log.schema";

const router = Router();

router.use(requireAuth, requireAdmin);

function sanitizeSearchTerm(term: string): string {
  return term.replace(/[,()%]/g, " ").trim();
}

router.delete(
  "/cleanup",
  validate(logCleanupSchema, "query"),
  asyncHandler(async (_req, res) => {
    const before = res.locals.validatedQuery.before as string;
    const supabase = createAdminClient();
    const { error } = await supabase
      .from("app_logs")
      .delete()
      .lt("created_at", before);

    if (error) {
      throw AppError.internal(`Gagal membersihkan log: ${error.message}`);
    }

    res.status(200).json({ data: { cleaned: true, before } });
  })
);

router.get(
  "/",
  validate(logQuerySchema, "query"),
  asyncHandler(async (_req, res) => {
    const query = res.locals.validatedQuery as LogQuery;
    const supabase = createAdminClient();

    let request = supabase
      .from("app_logs")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false });

    if (query.level) {
      request = request.eq("level", query.level);
    }
    if (query.event) {
      request = request.eq("event", query.event);
    }
    if (query.search) {
      const term = sanitizeSearchTerm(query.search);
      if (term) {
        request = request.or(
          `event.ilike.%${term}%,message.ilike.%${term}%`
        );
      }
    }
    if (query.from) {
      request = request.gte("created_at", query.from);
    }
    if (query.to) {
      request = request.lte("created_at", query.to);
    }

    const from = (query.page - 1) * query.limit;
    const to = from + query.limit - 1;
    const { data, error, count } = await request.range(from, to);

    if (error) {
      throw AppError.internal(`Gagal memuat log: ${error.message}`);
    }

    res.status(200).json({
      data: data ?? [],
      meta: {
        page: query.page,
        limit: query.limit,
        total: count ?? 0,
        totalPages: Math.ceil((count ?? 0) / query.limit),
      },
    });
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("app_logs")
      .select("*")
      .eq("id", getParam(req, "id"))
      .maybeSingle();

    if (error) {
      throw AppError.internal(`Gagal memuat log: ${error.message}`);
    }
    if (!data) {
      throw AppError.notFound("Log tidak ditemukan.");
    }

    res.status(200).json({ data });
  })
);

export default router;
