import express from "express";
import { getTotalUsers } from "../controllers/dashboardController.js";
import { getRegistrationsLast7Days } from "../controllers/dashboardController.js";
import { getVisitsLast7Days } from "../controllers/dashboardController.js";
import { getUsersThisWeek } from "../controllers/dashboardController.js";
import { getUsersThisMonth } from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/total-users", getTotalUsers);
router.get("/registrations-last-7-days", getRegistrationsLast7Days);
router.get("/visits-last-7-days", getVisitsLast7Days);
router.get("/users-this-week", getUsersThisWeek);
router.get("/users-this-month", getUsersThisMonth);

export default router;
