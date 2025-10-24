import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/user.js";
dotenv.config();

export const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log("Authorization header:", authHeader);

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    console.log("No token or invalid format");
    return res.status(401).json({
      status: 401,
      message: "Unauthorized",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded token:", decoded);

    const user = await User.findById(decoded.id);
    if (!user) {
      console.log("User not found for token id:", decoded.id);
      return res.status(401).json({ status: 401, message: "User Not Found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.log("Token verification failed:", error.message);
    return res.status(401).json({ status: 401, message: "Invalid Token" });
  }
};
