import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import app from "../src/app";
import { requireRole } from "../src/middleware/auth";

describe("auth middleware", () => {
  it("rejects /auth/me without a token", async () => {
    const response = await request(app).get("/auth/me");

    expect(response.status).toBe(401);
    expect(response.body.error.code).toBe("UNAUTHORIZED");
  });

  it("rejects a role that is not allowed", () => {
    const req = {
      user: { role: "JOB_SEEKER" },
    } as Parameters<ReturnType<typeof requireRole>>[0];
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as Parameters<ReturnType<typeof requireRole>>[1];
    const next = vi.fn();

    requireRole("EMPLOYER")(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });
});
