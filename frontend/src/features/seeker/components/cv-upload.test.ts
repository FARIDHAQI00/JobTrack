import { describe, expect, it } from "vitest";
import { validateCv } from "./cv-upload";

describe("CV file validation", () => {
  it("accepts a PDF of at most 5 MB", () => expect(validateCv({ name: "CV.pdf", type: "application/pdf", size: 5 * 1024 * 1024 })).toBeNull());
  it("rejects a file exceeding 5 MB", () => expect(validateCv({ name: "CV.pdf", type: "application/pdf", size: 5 * 1024 * 1024 + 1 })).toBeTruthy());
  it("rejects an invalid file format", () => expect(validateCv({ name: "CV.png", type: "image/png", size: 10 })).toBeTruthy());
  it("rejects empty files", () => expect(validateCv({ name: "CV.pdf", type: "application/pdf", size: 0 })).toBeTruthy());
});
