import nodemailer from "nodemailer";
import dotenv from "dotenv";
import { logger } from "./loggerService.js";
dotenv.config();

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  logger.error("EMAIL_USER or EMAIL_PASS missing in environment file");
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendWelcome = async (email, name = "there") => {
  if (!email) {
    logger.warn("sendWelcome called without email");
    return;
  }

  logger.info(`Welcome email triggered for ${email}`);

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Welcome to AccessHub",
    text: `Hello ${name},
    Welcome to AccessHub! We're excited to have you on board.
    Best regards,
    The AccessHub Team`,
  };

  try {
    await transporter.sendMail(mailOptions);
    logger.info(`Welcome email sent successfully to ${email}`);
  } catch (err) {
    logger.error(`Failed sending welcome email to ${email} - ${err.message}`);
  }
};
