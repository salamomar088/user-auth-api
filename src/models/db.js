import mysql from "mysql2/promise";
import { configdb } from "../config/configdb.js";
import { logger } from "../services/loggerService.js";

const MAX_RETRIES = 10;
const RETRY_DELAY = 3000;

export let db;

async function connectWithRetry(attempt = 1) {
  try {
    db = await mysql.createConnection(configdb);
    logger.info("Database connected successfully");
  } catch (err) {
    logger.warn(
      `Database connection failed (attempt ${attempt}/${MAX_RETRIES}): ${err.message}`
    );
    if (attempt < MAX_RETRIES) {
      logger.info(`Retrying in ${RETRY_DELAY / 1000} seconds...`);
      await new Promise((res) => setTimeout(res, RETRY_DELAY));
      return connectWithRetry(attempt + 1);
    } else {
      logger.error(
        "Could not connect to the database after retries. Exiting..."
      );
      process.exit(1);
    }
  }
}
await connectWithRetry();
