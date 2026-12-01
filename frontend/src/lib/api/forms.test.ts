import { beforeEach, describe, expect, it, vi } from "vitest";
import { browserApiFetch } from "./browser";
import { submitEmployerJob, updateEmployerProfile } from "./forms";
vi.mock("./browser", () => ({ browserApiFetch: vi.fn().mockResolvedValue({ data: {} }) }));
beforeEach(() => vi.clearAllMocks());
describe("API forms", () => {
  it("serializes validated salary fields and uses the employer endpoint", async () => {
    const data = new FormData(); data.set("title", "Frontend Developer"); data.set("salaryMin", "100"); data.set("salaryMax", "200");
    await submitEmployerJob(data, "job-id");
    expect(browserApiFetch).toHaveBeenCalledWith("/employer/jobs/job-id", expect.objectContaining({ method: "PATCH" }));
    expect(JSON.parse(String(vi.mocked(browserApiFetch).mock.calls[0][1]?.body))).toMatchObject({ title: "Frontend Developer", salaryMin: 100, salaryMax: 200 });
  });
  it("rejects an inverted salary range before sending a request", async () => {
    const data = new FormData(); data.set("salaryMin", "200"); data.set("salaryMax", "100");
    await expect(submitEmployerJob(data)).rejects.toThrow(); expect(browserApiFetch).not.toHaveBeenCalled();
  });
  it("normalizes the company website", async () => {
    const data = new FormData(); data.set("name", "Example Company"); data.set("website", "example.com");
    await updateEmployerProfile(data);
    expect(JSON.parse(String(vi.mocked(browserApiFetch).mock.calls[0][1]?.body))).toMatchObject({ website: "https://example.com" });
  });
});
