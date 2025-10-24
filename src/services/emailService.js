import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  console.error(
    "EMAIL_USER or EMAIL_PASS not defined in .env. Please set them before running."
  );
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendWelcome = async (email, name) => {
  if (!email) {
    console.error("No email specified for sendWelcome.");
    return;
  }

  console.log(`sendWelcome called for ${email}`);
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Welcome to User API",
    text: `Hello ${name} Welcome To Our API`,
  };
};
const testEmail = "your_target_email@gmail.com";
const testName = "Test User";

sendWelcome(testEmail, testName);
