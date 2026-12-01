import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../../middleware/auth";
import { createUserClient } from "../../lib/supabase";
import { asyncHandler } from "../../lib/async-handler";
import { AppError } from "../../lib/errors";
import { getParam } from "../../lib/params";

export const notificationsRouter = Router();
notificationsRouter.use(requireAuth);

notificationsRouter.get("/", asyncHandler(async (req, res) => {
  const parsed = z.object({ page: z.coerce.number().int().min(1).default(1), limit: z.coerce.number().int().min(1).max(50).default(20) }).safeParse(req.query);
  if (!parsed.success) throw AppError.badRequest("Pagination tidak valid.");
  const { page, limit } = parsed.data;
  const db = createUserClient(req.accessToken!);
  const { data, count, error } = await db.from("notifications").select("*", { count: "exact" }).eq("user_id", req.user!.id).order("created_at", { ascending: false }).range((page - 1) * limit, page * limit - 1);
  if (error) throw AppError.internal("Gagal memuat notifikasi.");
  res.json({ data: data ?? [], meta: { page, limit, total: count ?? 0, totalPages: Math.ceil((count ?? 0) / limit) } });
}));

notificationsRouter.get("/unread-count", asyncHandler(async (req, res) => {
  const { count, error } = await createUserClient(req.accessToken!).from("notifications").select("id", { count: "exact", head: true }).eq("user_id", req.user!.id).is("read_at", null);
  if (error) throw AppError.internal("Gagal menghitung notifikasi.");
  res.json({ data: { count: count ?? 0 } });
}));

notificationsRouter.patch("/read-all", asyncHandler(async (req, res) => {
  const { error } = await createUserClient(req.accessToken!).from("notifications").update({ read_at: new Date().toISOString() }).eq("user_id", req.user!.id).is("read_at", null);
  if (error) throw AppError.internal("Gagal memperbarui notifikasi.");
  res.json({ data: { updated: true } });
}));

notificationsRouter.patch("/:id/read", asyncHandler(async (req, res) => {
  const id = getParam(req, "id");
  if (!z.uuid().safeParse(id).success) throw AppError.badRequest("ID notifikasi tidak valid.");
  const { data, error } = await createUserClient(req.accessToken!).from("notifications").update({ read_at: new Date().toISOString() }).eq("id", id).eq("user_id", req.user!.id).select("id").maybeSingle();
  if (error) throw AppError.internal("Gagal memperbarui notifikasi.");
  if (!data) throw AppError.notFound("Notifikasi tidak ditemukan.");
  res.json({ data: { updated: true } });
}));
