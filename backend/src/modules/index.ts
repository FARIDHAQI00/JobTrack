import type { Express } from "express";

/**
 * Extension point untuk modul fitur baru.
 *
 * Hanif mendaftarkan `cvRouter` (H-08) dan `notificationsRouter` (H-10)
 * di sini supaya `app.ts` (milik Farid) tidak perlu diubah.
 */
export function registerFeatureRoutes(_app: Express): void {
  // H-08: _app.use("/", cvRouter);
  // H-10: _app.use("/", notificationsRouter);
}
