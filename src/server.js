import express from "express";
import dotenv from "dotenv";
import app from "./app.js";
import { logger } from "./services/loggerService.js";
dotenv.config();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  logger.info(`Server is running on ${PORT}/`);
});
