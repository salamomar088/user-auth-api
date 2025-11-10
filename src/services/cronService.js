import cron from "node-cron";
import { db } from "../models/db.js";
import { logger } from "./loggerService.js";

const cleanup = async () => {
  logger.info("Cron Cleanup: Checking for expired users (>24h)...");
  try {
    await db.execute(`
      DELETE FROM user_log
      WHERE user_id IN (
        SELECT id FROM users WHERE TIMESTAMPDIFF(HOUR, created_at, NOW()) > 24
      )
    `);

    const [result] = await db.execute(`
      DELETE FROM users
      WHERE TIMESTAMPDIFF(HOUR, created_at, NOW()) > 24
    `);

    if (result.affectedRows > 0) {
      logger.info(`Cron Cleanup: Deleted ${result.affectedRows} expired users`);
    } else {
      logger.info("Cron Cleanup: No expired users found");
    }
  } catch (err) {
    logger.error("Cron Cleanup Error: " + err.message);
  }
};

cleanup();

cron.schedule("0 0 * * *", cleanup);
