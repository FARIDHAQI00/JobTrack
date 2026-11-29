import type { NextFunction, Request, Response } from "express";
import { AppError } from "../lib/errors";
import { logger } from "../lib/logger";

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    error: {
      code: "NOT_FOUND",
      message: "Endpoint tidak ditemukan.",
      requestId: req.requestId,
    },
  });
}

export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const appError =
    error instanceof AppError
      ? error
      : new AppError("INTERNAL_ERROR", "Terjadi kesalahan pada server.", 500);

  if (appError.statusCode >= 500) {
    logger.error("api.error", appError.message, {
      requestId: req.requestId,
      userId: req.user?.id,
      role: req.user?.role,
      method: req.method,
      path: req.originalUrl,
      statusCode: appError.statusCode,
      error,
    });
  }

  res.status(appError.statusCode).json({
    error: {
      code: appError.code,
      message: appError.message,
      details: appError.details,
      requestId: req.requestId,
    },
  });
}
