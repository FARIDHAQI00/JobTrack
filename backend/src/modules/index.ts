import type { Express } from "express";
import { notificationsRouter } from "./notifications/notifications.routes";
import { cvRouter } from "./cv/cv.routes";

/**
 * Extension point untuk modul fitur baru.
 *
 * Hanif mendaftarkan `cvRouter` (H-08) dan `notificationsRouter` (H-10)
 * di sini supaya `app.ts` (milik Farid) tidak perlu diubah.
 */
export function registerFeatureRoutes(_app: Express): void {
  _app.use("/", cvRouter);
  _app.use("/notifications", notificationsRouter);
}
