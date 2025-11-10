import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/shutdown", authMiddleware, (req, res) => {
  res.status(200).json({ message: "Server shutting down..." });

  setTimeout(() => {
    try {
      try {
        process.kill(process.ppid, "SIGINT");
      } catch {}
      try {
        process.kill(process.ppid, "SIGTERM");
      } catch {}
    } catch {}
    process.exit(0);
  }, 2000);
});
export default router;
