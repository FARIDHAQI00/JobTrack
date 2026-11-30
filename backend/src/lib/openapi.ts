import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const filePath = path.join(process.cwd(), "openapi.yaml");

export const openApiDocument = YAML.parse(
  fs.readFileSync(filePath, "utf8")
) as Record<string, unknown>;
