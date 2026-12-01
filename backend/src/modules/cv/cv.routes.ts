import { Router } from "express";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { requireAuth, requireRole } from "../../middleware/auth";
import { createAdminClient, createUserClient } from "../../lib/supabase";
import { asyncHandler } from "../../lib/async-handler";
import { AppError } from "../../lib/errors";
import { getParam } from "../../lib/params";
import { validate } from "../../middleware/validate";

export const cvRouter = Router();
const maxSize = 5 * 1024 * 1024;
const cvFile = z.object({ fileName: z.string().trim().min(1).max(180).regex(/\.pdf$/i), contentType: z.literal("application/pdf"), size: z.number().int().min(1).max(maxSize) });
const commitFile = cvFile.extend({ path: z.string().min(1).max(300) });
const cvColumns = "cv_path, cv_file_name, cv_size, cv_updated_at";
const belongsTo = (path: string, id: string) => path.startsWith(`${id}/`) && /^[a-f0-9-]+\.pdf$/.test(path.slice(id.length + 1));

cvRouter.post("/seeker/profile/cv/upload-url", requireAuth, requireRole("JOB_SEEKER"), validate(cvFile), asyncHandler(async (req, res) => {
  const db = createUserClient(req.accessToken!);
  const { data: profile, error: profileError } = await db.from("seeker_profiles").select("user_id").eq("user_id", req.user!.id).maybeSingle();
  if (profileError) throw AppError.internal("Gagal memuat profil.");
  if (!profile) throw AppError.badRequest("Simpan profil sebelum mengunggah CV.");
  const path = `${req.user!.id}/${randomUUID()}.pdf`;
  const { data, error } = await db.storage.from("cvs").createSignedUploadUrl(path);
  if (error || !data) throw AppError.internal("Gagal menyiapkan upload CV.");
  res.json({ data: { path, token: data.token, signedUrl: data.signedUrl } });
}));

cvRouter.put("/seeker/profile/cv", requireAuth, requireRole("JOB_SEEKER"), validate(commitFile), asyncHandler(async (req, res) => {
  const body = req.body as z.infer<typeof commitFile>;
  const userId = req.user!.id;
  if (!belongsTo(body.path, userId)) throw AppError.forbidden();
  const db = createUserClient(req.accessToken!);
  const bucket = db.storage.from("cvs");
  const { data: file, error: fileError } = await bucket.info(body.path);
  if (fileError || !file) throw AppError.badRequest("File CV belum diunggah.");
  const actualSize = file.size ?? file.metadata?.size;
  if (actualSize !== body.size || (file.contentType ?? file.metadata?.mimetype) !== "application/pdf") throw AppError.badRequest("File CV tidak sesuai.");
  const { data: old, error: oldError } = await db.from("seeker_profiles").select(cvColumns).eq("user_id", userId).maybeSingle();
  if (oldError) throw AppError.internal("Gagal memuat profil.");
  if (!old) throw AppError.badRequest("Simpan profil dahulu.");
  const { error } = await db.from("seeker_profiles").update({ cv_path: body.path, cv_file_name: body.fileName, cv_size: body.size, cv_updated_at: new Date().toISOString() }).eq("user_id", userId);
  if (error) throw AppError.internal("Gagal menyimpan CV.");
  if (old.cv_path && old.cv_path !== body.path && belongsTo(old.cv_path, userId)) await bucket.remove([old.cv_path]);
  res.json({ data: { updated: true } });
}));

cvRouter.get("/seeker/profile/cv", requireAuth, requireRole("JOB_SEEKER"), asyncHandler(async (req, res) => {
  const db = createUserClient(req.accessToken!);
  const { data: profile, error } = await db.from("seeker_profiles").select(cvColumns).eq("user_id", req.user!.id).maybeSingle();
  if (error) throw AppError.internal("Gagal memuat CV.");
  if (!profile?.cv_path || !belongsTo(profile.cv_path, req.user!.id)) { res.json({ data: null }); return; }
  const signed = await db.storage.from("cvs").createSignedUrl(profile.cv_path, 60, { download: profile.cv_file_name ?? true });
  if (signed.error || !signed.data) throw AppError.internal("Gagal membuat tautan CV.");
  res.json({ data: { fileName: profile.cv_file_name, size: profile.cv_size, updatedAt: profile.cv_updated_at, signedUrl: signed.data.signedUrl } });
}));

cvRouter.delete("/seeker/profile/cv", requireAuth, requireRole("JOB_SEEKER"), asyncHandler(async (req, res) => {
  const db = createUserClient(req.accessToken!);
  const userId = req.user!.id;
  const { data: profile, error } = await db.from("seeker_profiles").select(cvColumns).eq("user_id", userId).maybeSingle();
  if (error) throw AppError.internal("Gagal memuat profil.");
  if (profile?.cv_path && belongsTo(profile.cv_path, userId)) {
    const removed = await db.storage.from("cvs").remove([profile.cv_path]);
    if (removed.error) throw AppError.internal("Gagal menghapus CV.");
  }
  const cleared = await db.from("seeker_profiles").update({ cv_path: null, cv_file_name: null, cv_size: null, cv_updated_at: null }).eq("user_id", userId);
  if (cleared.error) throw AppError.internal("Gagal memperbarui profil.");
  res.json({ data: { deleted: true } });
}));

cvRouter.get("/employer/applications/:id/cv", requireAuth, requireRole("EMPLOYER"), asyncHandler(async (req, res) => {
  const db = createUserClient(req.accessToken!);
  const id = getParam(req, "id");
  if (!z.uuid().safeParse(id).success) throw AppError.notFound();
  const { data: application, error } = await db.from("applications").select("seeker_id, jobs!inner(companies!inner(user_id))").eq("id", id).eq("jobs.companies.user_id", req.user!.id).maybeSingle();
  if (error) throw AppError.internal("Gagal memuat lamaran.");
  if (!application) throw AppError.notFound("Lamaran tidak ditemukan.");
  const { data: profile, error: profileError } = await db.from("seeker_profiles").select(cvColumns).eq("user_id", application.seeker_id).maybeSingle();
  if (profileError) throw AppError.internal("Gagal memuat CV.");
  if (!profile?.cv_path || !belongsTo(profile.cv_path, application.seeker_id)) throw AppError.notFound("Kandidat belum mengunggah CV.");
  const signed = await createAdminClient().storage.from("cvs").createSignedUrl(profile.cv_path, 60, { download: profile.cv_file_name ?? true });
  if (signed.error || !signed.data) throw AppError.internal("Gagal membuat tautan CV.");
  res.json({ data: { signedUrl: signed.data.signedUrl, fileName: profile.cv_file_name } });
}));
