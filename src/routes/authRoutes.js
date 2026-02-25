import express from "express";
import {
  registerUser,
  loginUser,
  upload,
} from "../controllers/authController.js";
import {
  refreshAccessToken,
  logoutUser,
} from "../controllers/authController.js";

const router = express.Router();
router.post("/register", upload.single("profileImage"), registerUser);
router.post("/login", loginUser);
router.post("/refresh", refreshAccessToken);
router.post("/logout", logoutUser);
export default router;
