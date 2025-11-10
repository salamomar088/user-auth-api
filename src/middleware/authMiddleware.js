import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/user.js";
dotenv.config();

export const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  req.logger.debug("Authorization header received");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    req.logger.warn("Missing or invalid Authorization header");
    return res.status(401).json({
      status: 401,
      message: "Unauthorized",
    });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.logger.debug("JWT decoded successfully");
    const user = await User.findById(decoded.id);
    if (!user) {
      req.logger.warn(`User not found for token id: ${decoded.id}`);
      return res.status(401).json({ status: 401, message: "User Not Found" });
    }
    req.user = user;
    next();
  } catch (error) {
    if (error?.name === "TokenExpiredError") {
      req.logger.warn("Token expired");
      return res.status(401).json({ status: 401, message: "Token expired" });
    }
    req.logger.warn(`Token verification failed: ${error.message}`);
    return res.status(401).json({ status: 401, message: "Invalid Token" });
  }
};
