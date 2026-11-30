import type { NextFunction, Request, Response } from "express";
import { logger } from "../lib/logger";

/**
 * Mencatat setiap request setelah response selesai.
 * Dipasang setelah request-id agar log punya korelasi.
 */
export function requestLogger(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const startedAt = Date.now();

  res.on("finish", () => {
    logger.info("api.request", undefined, {
      requestId: req.requestId,
      userId: req.user?.id,
      role: req.user?.role,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Date.now() - startedAt,
    });
  });

  next();
}
