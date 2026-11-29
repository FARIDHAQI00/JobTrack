import { z } from "zod";

export const logLevelSchema = z.enum([
  "debug",
  "info",
  "warn",
  "error",
  "fatal",
]);

export const logQuerySchema = z.object({
  level: logLevelSchema.optional(),
  event: z.string().trim().max(120).optional(),
  search: z.string().trim().max(120).optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(25),
});

export const logCleanupSchema = z.object({
  before: z.string().datetime(),
});

export type LogQuery = z.infer<typeof logQuerySchema>;
