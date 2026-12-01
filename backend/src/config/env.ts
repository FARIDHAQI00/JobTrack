import dotenv from "dotenv";
import { z } from "zod";

dotenv.config({ quiet: true });

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  CORS_ORIGIN: z.string().default("http://localhost:3000"),
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_ANON_KEY: z.string().min(1).optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  ADMIN_EMAILS: z.string().default(""),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default("info"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error(
    "[jobtrack-api] Invalid environment variables:",
    parsed.error.flatten().fieldErrors
  );
  throw new Error("Invalid environment variables");
}

const raw = parsed.data;

// Default origin deployment UAS; CORS_ORIGIN tetap bisa menambah/mengganti.
const defaultCorsOrigins = [
  "http://localhost:3000",
  "https://job-track-ivory-omega.vercel.app",
];

export const env = {
  ...raw,
  corsOrigins: Array.from(
    new Set([...raw.CORS_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean), ...defaultCorsOrigins])
  ),
  adminEmails: raw.ADMIN_EMAILS.split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
};
