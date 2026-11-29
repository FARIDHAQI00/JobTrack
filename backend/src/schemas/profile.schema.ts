import { z } from "zod";

export const seekerProfileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Nama lengkap minimal 2 karakter.")
    .max(120, "Nama lengkap maksimal 120 karakter."),
  headline: z
    .string()
    .trim()
    .max(160, "Headline maksimal 160 karakter.")
    .optional(),
  bio: z
    .string()
    .trim()
    .max(2000, "Bio maksimal 2000 karakter.")
    .optional(),
  location: z
    .string()
    .trim()
    .max(120, "Lokasi maksimal 120 karakter.")
    .optional(),
  phone: z
    .string()
    .trim()
    .max(30, "Nomor telepon maksimal 30 karakter.")
    .optional(),
});

export const companyProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama perusahaan minimal 2 karakter.")
    .max(120, "Nama perusahaan maksimal 120 karakter."),
  description: z
    .string()
    .trim()
    .max(2000, "Deskripsi maksimal 2000 karakter.")
    .optional(),
  location: z
    .string()
    .trim()
    .max(120, "Lokasi maksimal 120 karakter.")
    .optional(),
  website: z
    .string()
    .trim()
    .max(200, "Website maksimal 200 karakter.")
    .optional(),
});

export type SeekerProfileBody = z.infer<typeof seekerProfileSchema>;
export type CompanyProfileBody = z.infer<typeof companyProfileSchema>;
