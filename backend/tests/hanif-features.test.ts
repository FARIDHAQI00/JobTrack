import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../src/app";

describe("CV and notification endpoints", () => {
  it.each(["/notifications", "/notifications/unread-count", "/seeker/profile/cv", "/employer/applications/example/cv"])("requires authentication for GET %s", async (path) => {
    const result = await request(app).get(path);
    expect(result.status).toBe(401);
  });
  it("requires authentication for upload URL", async () => {
    expect((await request(app).post("/seeker/profile/cv/upload-url").send({})).status).toBe(401);
  });
  it("requires authentication for notification updates", async () => {
    expect((await request(app).patch("/notifications/read-all")).status).toBe(401);
  });
});
