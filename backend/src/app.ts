import cors from "cors";
import express from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import { env } from "./config/env";
import { getOpenApiDocument } from "./lib/openapi";
import {
  errorHandler,
  notFoundHandler,
} from "./middleware/error-handler";
import adminLogsRoutes from "./routes/admin-logs.routes";
import { requestId } from "./middleware/request-id";
import { requestLogger } from "./middleware/request-logger";
import { registerFeatureRoutes } from "./modules";
import authRoutes from "./routes/auth.routes";
import companiesRoutes from "./routes/companies.routes";
import employerApplicationsRoutes from "./routes/employer-applications.routes";
import employerDashboardRoutes from "./routes/employer-dashboard.routes";
import employerJobsRoutes from "./routes/employer-jobs.routes";
import employerProfileRoutes from "./routes/employer-profile.routes";
import jobsRoutes from "./routes/jobs.routes";
import seekerApplicationsRoutes from "./routes/seeker-applications.routes";
import seekerDashboardRoutes from "./routes/seeker-dashboard.routes";
import seekerJobsRoutes from "./routes/seeker-jobs.routes";
import seekerProfileRoutes from "./routes/seeker-profile.routes";
import seekerSavedJobsRoutes from "./routes/seeker-saved-jobs.routes";

const app = express();

app.disable("x-powered-by");
app.use(requestId);
app.use(requestLogger);
app.use(helmet());
app.use(
  cors({
    origin: env.corsOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Request-Id"],
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(
  rateLimit({
    windowMs: 60_000,
    limit: 120,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
      error: {
        code: "RATE_LIMITED",
        message: "Terlalu banyak permintaan. Coba lagi sebentar lagi.",
      },
    },
  })
);

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
    version: "0.1.0",
  });
});

app.use("/auth", authRoutes);
app.use("/jobs", jobsRoutes);
app.use("/seeker/dashboard", seekerDashboardRoutes);
app.use("/seeker/jobs", seekerJobsRoutes);
app.use("/seeker/applications", seekerApplicationsRoutes);
app.use("/seeker/saved-jobs", seekerSavedJobsRoutes);
app.use("/seeker/profile", seekerProfileRoutes);
app.use("/employer/dashboard", employerDashboardRoutes);
app.use("/employer/jobs", employerJobsRoutes);
app.use("/employer/applications", employerApplicationsRoutes);
app.use("/employer/profile", employerProfileRoutes);
app.use("/companies", companiesRoutes);
app.use("/admin/logs", adminLogsRoutes);
registerFeatureRoutes(app);

app.get("/openapi.json", (_req, res) => {
  res.status(200).json(getOpenApiDocument());
});

app.get("/docs", (_req, res) => {
  res.type("html").send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>JobTrack API — Swagger UI</title>
    <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
    <script>
      window.SwaggerUIBundle({ url: "/openapi.json", dom_id: "#swagger-ui" });
    </script>
  </body>
</html>`);
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
