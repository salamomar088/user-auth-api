import bcrypt from "bcrypt";
import fs from "fs";
import path from "path";
import multer from "multer";
import User from "../models/user.js";
import { generateToken } from "../services/tokenService.js";
import { sendWelcome } from "../services/emailService.js";
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/profile_images");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
export const upload = multer({ storage });
const deleteUploadedFile = (req) => {
  if (req.file && fs.existsSync(req.file.path)) {
    fs.unlinkSync(req.file.path);
    console.log("Deleted unused uploaded file:", req.file.path);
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
    const profileImage = req.file ? req.file.filename : null;

    await User.save({ name, email, password: hashedPassword, profileImage });
    sendWelcome(email, name).catch(console.error);

    res.status(200).json({
      status: 200,
      message: "User registered successfully",
    });
  } catch (error) {
    deleteUploadedFile(req);
    console.error("Register error:", error);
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
      return res.status(400).json({ status: 400, message: "Invalid user" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ status: 400, message: "Invalid credentials" });
    }
    const token = generateToken(user.id);
    res.status(200).json({ status: 200, message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ status: 500, message: error.message });
  }
};
