import type { Request } from "express";
import { z } from "zod";

/**
 * Express 5 mengetik params sebagai string | string[].
 * Helper ini mengambil nilai string pertama dengan aman.
 */
export function getParam(req: Request, name: string): string {
  const value = req.params[name];
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

/**
 * Validasi bentuk ID sebelum query Supabase.
 *
 * `z.guid()` dipakai (bukan `z.uuid()`) agar ID seed demo yang bukan
 * UUID RFC tetap diterima; Postgres sendiri menerima bentuk GUID ini.
 */
export function isGuid(value: string): boolean {
  return z.guid().safeParse(value).success;
}
