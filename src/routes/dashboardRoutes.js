import express from "express";
import { getTotalUsers } from "../controllers/dashboardController.js";
import { getRegistrationsLast7Days } from "../controllers/dashboardController.js";
import { getVisitsLast7Days } from "../controllers/dashboardController.js";
import { getGrowthWeekVsMonth } from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/total-users", getTotalUsers);
router.get("/registrations-last-7-days", getRegistrationsLast7Days);
router.get("/visits-last-7-days", getVisitsLast7Days);
router.get("/growth", getGrowthWeekVsMonth);

export default router;
