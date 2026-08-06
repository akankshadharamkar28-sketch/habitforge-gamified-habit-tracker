import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { getDashboardData, getAnalyticsData, } from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/", authMiddleware, getDashboardData);
router.get( "/analytics", authMiddleware, getAnalyticsData);

export default router;