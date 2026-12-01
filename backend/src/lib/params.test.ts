import { describe, expect, it } from "vitest";
import { isGuid } from "./params";

describe("isGuid", () => {
  it("menerima UUID RFC dan GUID seed demo", () => {
    expect(isGuid("fcdad70d-868d-4dc3-a7f4-ca4c7943b80c")).toBe(true);
    expect(isGuid("55555555-5555-5555-5555-555555555501")).toBe(true);
  });

  it("menolak ID yang bukan format GUID", () => {
    expect(isGuid("does-not-exist")).toBe(false);
    expect(isGuid("")).toBe(false);
  });
});
