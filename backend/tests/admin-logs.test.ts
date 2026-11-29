import type { NextFunction, Request, Response } from "express";
import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import app from "../src/app";
import { requireAdmin } from "../src/middleware/auth";

describe("admin logs", () => {
  it("rejects unauthenticated requests", async () => {
    const response = await request(app).get("/admin/logs");

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe("UNAUTHORIZED");
  });

  it("rejects authenticated non-admin users", () => {
    const req = {
      user: { isAdmin: false },
    } as Request;
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as Response;
    const next = vi.fn() as unknown as NextFunction;

    requireAdmin(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });
});
