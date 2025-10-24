import bcrypt from "bcrypt";
import path from "path";
import fs from "fs";
import User from "../models/user.js";
import { generateToken } from "../services/tokenService.js";
import { sendWelcome } from "../services/emailService.js";
import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/profile_images");
  },
  filename: (req, file, cb) => {
    const filename = Date.now() + path.extname(file.originalname);
    cb(null, filename);
  },
});
export const upload = multer({ storage });

const deleteFile = (filePath) => {
  if (filePath && fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    console.log("Deleted unused uploaded file:", filePath);
  }
};
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const profileImage = req.file ? req.file.filename : null;
    if (!name || !email || !password) {
      deleteFile(req.file?.path);
      return res.status(400).json({
        status: 400,
        message: "Fields Should Not Be Empty",
      });
    }
    if (!email.includes("@")) {
      deleteFile(req.file?.path);
      return res
        .status(400)
        .json({ status: 400, message: "Invalid email format" });
    }
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).+$/;
    if (!passwordRegex.test(password)) {
      deleteFile(req.file?.path);
      return res.status(400).json({
        status: 400,
        message:
          "Password must contain at least one uppercase letter and one special character",
      });
    }
    if (User.findByEmail(email)) {
      deleteFile(req.file?.path);
      return res
        .status(400)
        .json({ status: 400, message: "Email Already Exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    sendWelcome(email, name).catch((err) =>
      console.error("Failed to send welcome email:", err)
    );
    const newUser = new User(name, email, hashedPassword, profileImage);
    newUser.save();
    console.log("User registered successfully:", newUser);

    res.status(200).json({
      status: 200,
      message: "User Registered Successfully",
    });
  } catch (error) {
    deleteFile(req.file?.path);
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
        .json({ status: 400, message: "Enter Email And Password" });
    }

    const user = User.findByEmail(email);
    if (!user) {
      return res.status(400).json({ status: 400, message: "Invalid User" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ status: 400, message: "Invalid Credentials" });
    }

    const token = generateToken(user.id);
    res.json({ token });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ status: 500, message: error.message });
  }
};
