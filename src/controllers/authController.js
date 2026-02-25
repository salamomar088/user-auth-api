import bcrypt from "bcrypt";
import fs from "fs";

import multer from "multer";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/user.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../services/tokenService.js";
import { sendWelcome } from "../services/emailService.js";

dotenv.config();

const storage = multer.memoryStorage();
export const upload = multer({ storage });

const deleteUploadedFile = (req) => {
  if (req.file && fs.existsSync(req.file.path)) {
    fs.unlinkSync(req.file.path);
    req.logger?.info(`Deleted unused uploaded file: ${req.file.path}`);
  }
};

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      deleteUploadedFile(req);
      return res
        .status(400)
        .json({ status: 400, message: "Fields should not be empty" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      deleteUploadedFile(req);
      return res
        .status(400)
        .json({ status: 400, message: "Invalid email format" });
    }

    if (!email.toLowerCase().endsWith("@gmail.com")) {
      deleteUploadedFile(req);
      return res
        .status(400)
        .json({ status: 400, message: "Only Gmail addresses are accepted." });
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).+$/;
    if (!passwordRegex.test(password)) {
      deleteUploadedFile(req);
      return res.status(400).json({
        status: 400,
        message:
          "Password must contain one uppercase letter and one special character",
      });
    }

    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      deleteUploadedFile(req);
      return res
        .status(400)
        .json({ status: 400, message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const profileImage = req.file ? req.file.buffer : null;

    await User.save({ name, email, password: hashedPassword, profileImage });
    req.logger.info(`User registered: ${email}`);

    sendWelcome(email, name).catch((err) =>
      req.logger.error(`sendWelcome failed: ${err.message}`)
    );

    res.status(200).json({
      status: 200,
      message: "User registered successfully",
    });
  } catch (error) {
    deleteUploadedFile(req);
    req.logger.error(`Register error: ${error.message}`);
    res.status(500).json({ status: 500, message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ status: 400, message: "Enter email and password" });
    }

    const user = await User.findByEmail(email);
    if (!user) {
      req.logger.warn(`Login failed, user not found: ${email}`);
      return res.status(400).json({ status: 400, message: "Invalid user" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      req.logger.warn(`Login failed wrong password: ${email}`);
      return res
        .status(400)
        .json({ status: 400, message: "Invalid credentials" });
    }

    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/api/v1/auth/refresh",
    });

    req.logger.info(`Login successful: ${email}`);

    return res.status(200).json({
      status: 200,
      message: "Login successful",
      token: accessToken,
    });
  } catch (error) {
    req.logger.error(`Login error: ${error.message}`);
    res.status(500).json({ status: 500, message: error.message });
  }
};

export const refreshAccessToken = async (req, res) => {
  try {
    const rt = req.cookies?.refreshToken;

    if (!rt) {
      return res.status(401).json({ status: 401, message: "No refresh token" });
    }

    const decoded = jwt.verify(rt, process.env.JWT_REFRESH_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ status: 401, message: "User Not Found" });
    }

    const newAccessToken = generateAccessToken(user.id);
    const newRefreshToken = generateRefreshToken(user.id);

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/api/v1/auth/refresh",
    });

    return res.status(200).json({ status: 200, token: newAccessToken });
  } catch (error) {
    return res
      .status(401)
      .json({ status: 401, message: "Invalid refresh token" });
  }
};

export const logoutUser = async (req, res) => {
  res.clearCookie("refreshToken", { path: "/api/v1/auth/refresh" });
  return res.status(200).json({ status: 200, message: "Logged out" });
};
