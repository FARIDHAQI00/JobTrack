import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

let cached: Record<string, unknown> | null = null;

/**
 * Dibuat lazy + fallback agar function Vercel tidak crash saat
 * `openapi.yaml` tidak ikut ter-bundle.
 */
export function getOpenApiDocument(): Record<string, unknown> {
  if (cached) {
    return cached;
  }

  try {
    const filePath = path.join(process.cwd(), "openapi.yaml");
    cached = YAML.parse(fs.readFileSync(filePath, "utf8")) as Record<
      string,
      unknown
    >;
  } catch (error) {
    console.error(
      "[jobtrack-api] openapi.yaml tidak terbaca; memakai spec fallback.",
      error
    );
    cached = {
      openapi: "3.0.3",
      info: {
        title: "JobTrack API",
        version: "0.1.0",
        description: "Spec fallback: openapi.yaml tidak ditemukan saat runtime.",
      },
      paths: {},
    };
  }

  return cached;
}
