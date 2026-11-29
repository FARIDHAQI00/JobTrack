import type { NextFunction, Request, RequestHandler, Response } from "express";
import type { ZodTypeAny } from "zod";
import { AppError } from "../lib/errors";

type RequestPart = "body" | "query" | "params";

/**
 * Validasi request dengan Zod.
 *
 * Body ditulis kembali ke `req.body`; query/params disimpan di
 * `res.locals.validatedQuery` / `res.locals.validatedParams` karena
 * Express 5 membuat `req.query` read-only.
 */
export function validate(
  schema: ZodTypeAny,
  part: RequestPart = "body"
): RequestHandler {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[part]);

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }));
      next(
        new AppError(
          "VALIDATION_ERROR",
          "Data yang dikirim tidak valid.",
          400,
          details
        )
      );
      return;
    }

    if (part === "body") {
      req.body = result.data;
    } else if (part === "query") {
      res.locals.validatedQuery = result.data;
    } else {
      res.locals.validatedParams = result.data;
    }

    next();
  };
}
