import express from "express";
import { getAllUsers, getProfile } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", authMiddleware, getAllUsers);
router.get("/profile", authMiddleware, getProfile);
export default router;
