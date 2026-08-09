import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import premiumMiddleware from "../middleware/premiumMiddleware.js";
import {
  getDashboardData,
  getAnalyticsData,
  getHeatmapData,
} from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/", authMiddleware, getDashboardData);

// Available to every logged-in user
router.get("/analytics", authMiddleware, getAnalyticsData);

// Premium-only endpoint, protected on backend
router.get(
  "/analytics/heatmap",
  authMiddleware,
  premiumMiddleware,
  getHeatmapData
);

export default router;