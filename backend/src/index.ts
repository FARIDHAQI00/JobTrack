import app from "./app";
import { env } from "./config/env";

const server = app.listen(env.PORT, () => {
  console.log(
    `[jobtrack-api] listening on http://localhost:${env.PORT} (${env.NODE_ENV})`
  );
});

function shutdown(signal: string) {
  console.log(`[jobtrack-api] ${signal} received, shutting down`);
  server.close(() => process.exit(0));
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
