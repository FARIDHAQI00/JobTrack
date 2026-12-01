import { afterEach, describe, expect, it, vi } from "vitest";
import { apiFetch, jsonRequest } from "./client";

afterEach(() => vi.unstubAllGlobals());
describe("REST API transport", () => {
  it("sends the bearer token and parses data", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ data: { id: "1" } }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    expect((await apiFetch("/auth/me", {}, "token")).data).toEqual({ id: "1" });
    expect(fetchMock.mock.calls[0][1].headers.get("Authorization")).toBe("Bearer token");
  });
  it("preserves a structured API error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ error: { code: "FORBIDDEN", message: "Tidak diizinkan" } }), { status: 403 })));
    await expect(apiFetch("/admin/logs")).rejects.toMatchObject({ status: 403, code: "FORBIDDEN", message: "Tidak diizinkan" });
  });
  it("rejects invalid response envelopes", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify("wrong"))));
    await expect(apiFetch("/jobs")).rejects.toMatchObject({ code: "INVALID_RESPONSE" });
  });
  it("serializes JSON mutation bodies", () => {
    expect(jsonRequest("PUT", { name: "Test" })).toEqual({ method: "PUT", body: '{"name":"Test"}' });
  });
});
