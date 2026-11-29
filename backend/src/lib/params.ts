import type { Request } from "express";

/**
 * Express 5 mengetik params sebagai string | string[].
 * Helper ini mengambil nilai string pertama dengan aman.
 */
export function getParam(req: Request, name: string): string {
  const value = req.params[name];
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}
