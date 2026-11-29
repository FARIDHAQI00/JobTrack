import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../src/app";

describe("GET /health", () => {
  it("returns the API status", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      status: "ok",
      version: "0.1.0",
    });
    expect(typeof response.body.timestamp).toBe("string");
  });
});
