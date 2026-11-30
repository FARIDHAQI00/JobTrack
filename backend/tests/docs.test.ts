import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../src/app";

describe("API docs", () => {
  it("serves the OpenAPI document", async () => {
    const response = await request(app).get("/openapi.json");

    expect(response.status).toBe(200);
    expect(response.body.openapi).toBe("3.0.3");
    expect(response.body.info.title).toBe("JobTrack API");
  });

  it("serves Swagger UI", async () => {
    const response = await request(app).get("/docs/");

    expect(response.status).toBe(200);
    expect(response.text).toContain("Swagger UI");
  });
});
