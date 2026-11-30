import type { NextFunction, Request, Response } from "express";
import { AppError } from "../lib/errors";
import { createServices } from "../repositories";

/**
 * Membuat service dengan token user dan melampirkannya ke request.
 * Wajib dipakai setelah `requireAuth`.
 */
export function attachServices(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  if (!req.accessToken) {
    next(AppError.unauthorized());
    return;
  }

  req.services = createServices(req.accessToken);
  next();
}
