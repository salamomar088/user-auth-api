import express from "express";
import { getUserProfileImage } from "../controllers/profileImageController.js";

const router = express.Router();

router.get("/:id", getUserProfileImage);

export default router;
