import { z } from "zod";

export const employmentTypeSchema = z.enum([
  "FULL_TIME",
  "PART_TIME",
  "CONTRACT",
  "INTERNSHIP",
]);

export const jobStatusSchema = z.enum(["OPEN", "CLOSED"]);

export const jobInputSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Judul minimal 3 karakter.")
      .max(120, "Judul maksimal 120 karakter."),
    description: z
      .string()
      .trim()
      .min(10, "Deskripsi minimal 10 karakter.")
      .max(5000, "Deskripsi maksimal 5000 karakter."),
    qualifications: z
      .string()
      .trim()
      .max(3000, "Kualifikasi maksimal 3000 karakter.")
      .optional(),
    category: z
      .string()
      .trim()
      .min(1, "Kategori wajib diisi.")
      .max(80, "Kategori maksimal 80 karakter."),
    location: z
      .string()
      .trim()
      .min(1, "Lokasi wajib diisi.")
      .max(120, "Lokasi maksimal 120 karakter."),
    employmentType: employmentTypeSchema,
    salaryMin: z.coerce
      .number()
      .int("Gaji harus bilangan bulat.")
      .nonnegative("Gaji tidak boleh negatif.")
      .optional(),
    salaryMax: z.coerce
      .number()
      .int("Gaji harus bilangan bulat.")
      .nonnegative("Gaji tidak boleh negatif.")
      .optional(),
  })
  .refine(
    (data) =>
      data.salaryMin === undefined ||
      data.salaryMax === undefined ||
      data.salaryMin <= data.salaryMax,
    {
      message: "Gaji minimum tidak boleh lebih besar dari gaji maksimum.",
      path: ["salaryMax"],
    }
  );

export const jobQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  category: z.string().trim().max(80).optional(),
  location: z.string().trim().max(120).optional(),
  employmentType: employmentTypeSchema.optional(),
  status: jobStatusSchema.optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export type JobInputBody = z.infer<typeof jobInputSchema>;
export type JobQuery = z.infer<typeof jobQuerySchema>;
