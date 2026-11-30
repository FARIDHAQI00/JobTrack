import type { NextFunction, Request, Response } from "express";
import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import app from "../src/app";
import { AppError } from "../src/lib/errors";
import { validate } from "../src/middleware/validate";

describe("HTTP middleware", () => {
  it("adds X-Request-Id and returns 404 for unknown routes", async () => {
    const response = await request(app).get("/tidak-ada");

    expect(response.status).toBe(404);
    expect(response.headers["x-request-id"]).toBeTruthy();
    expect(response.body.error).toMatchObject({
      code: "NOT_FOUND",
      requestId: response.headers["x-request-id"],
    });
  });

  it("rejects invalid body with VALIDATION_ERROR", () => {
    const middleware = validate(
      z.object({ name: z.string().min(2, "Nama minimal 2 karakter") })
    );
    const req = { body: { name: "a" } } as Request;
    const res = { locals: {} } as unknown as Response;
    const next = vi.fn() as unknown as NextFunction;

    middleware(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    const error = (next as unknown as ReturnType<typeof vi.fn>).mock
      .calls[0][0] as AppError;
    expect(error).toBeInstanceOf(AppError);
    expect(error.code).toBe("VALIDATION_ERROR");
    expect(error.details).toEqual([
      { path: "name", message: "Nama minimal 2 karakter" },
    ]);
  });
});
