import { z } from "zod";

export const applicationStatusSchema = z.enum([
  "APPLIED",
  "SCREENING",
  "INTERVIEW",
  "ACCEPTED",
  "REJECTED",
]);

export const applySchema = z.object({
  coverLetter: z
    .string()
    .trim()
    .max(3000, "Surat lamaran maksimal 3000 karakter.")
    .optional(),
});

export const updateApplicationStatusSchema = z.object({
  status: applicationStatusSchema,
});

export const applicationQuerySchema = z.object({
  status: applicationStatusSchema.optional(),
});

export type ApplyBody = z.infer<typeof applySchema>;
export type UpdateApplicationStatusBody = z.infer<
  typeof updateApplicationStatusSchema
>;
export type ApplicationQuery = z.infer<typeof applicationQuerySchema>;
