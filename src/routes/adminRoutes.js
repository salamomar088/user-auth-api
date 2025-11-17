import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { logger } from "../services/loggerService.js";

const router = express.Router();

router.post("/shutdown", authMiddleware, (req, res) => {
  logger.warn("Shutdown request received — stopping server...");
  res.status(200).json({ message: "Server shutting down..." });

  setTimeout(() => {
    logger.info("Server shutting down now.");
    process.exit(0); // this now works because node is PID 1
  }, 1500);
});

export default router;
