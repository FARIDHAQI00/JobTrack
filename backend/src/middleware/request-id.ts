import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

/**
 * Memberi setiap request ID unik untuk korelasi log.
 * ID dari client dipakai ulang bila formatnya wajar.
 */
export function requestId(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const incoming = req.header("x-request-id")?.trim();
  const id =
    incoming && incoming.length > 0 && incoming.length <= 128
      ? incoming
      : randomUUID();

  req.requestId = id;
  res.setHeader("X-Request-Id", id);
  next();
}
