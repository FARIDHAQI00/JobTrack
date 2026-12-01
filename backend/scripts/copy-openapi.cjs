const fs = require("node:fs");
const path = require("node:path");

const source = path.join(__dirname, "..", "openapi.yaml");
const targetDir = path.join(__dirname, "..", "api");
const target = path.join(targetDir, "openapi.yaml");

if (!fs.existsSync(source)) {
  console.warn("[openapi] openapi.yaml tidak ditemukan; dilewati.");
  process.exit(0);
}

fs.mkdirSync(targetDir, { recursive: true });
fs.copyFileSync(source, target);
console.log("[openapi] openapi.yaml disalin ke api/openapi.yaml");
