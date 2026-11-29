import { describe, expect, it } from "vitest";
import { redactForLog } from "../src/lib/logger";

describe("redactForLog", () => {
  it("redacts sensitive keys recursively", () => {
    expect(
      redactForLog({
        password: "secret",
        nested: { token: "abc", ok: 1 },
        authorization: "Bearer abc",
      })
    ).toEqual({
      password: "[REDACTED]",
      nested: { token: "[REDACTED]", ok: 1 },
      authorization: "[REDACTED]",
    });
  });

  it("redacts JWT strings", () => {
    expect(redactForLog("eyJhbGciOi.eyJzdWIi.signature")).toBe(
      "[REDACTED_JWT]"
    );
  });
});
