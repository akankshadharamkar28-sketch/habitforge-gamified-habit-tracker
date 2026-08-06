import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import premiumMiddleware from "../middleware/premiumMiddleware.js";
import {
  createHabit,
  getHabits,
  updateHabit,
  deleteHabit,
  completeHabit,
  exportHabitsCSV,
} from "../controllers/habitController.js";

const router = express.Router();

// Create Habit
router.post("/", authMiddleware, createHabit);

router.get("/", authMiddleware, getHabits);

router.get(
  "/export",
  authMiddleware,
  premiumMiddleware,
  exportHabitsCSV
);

router.put("/:id", authMiddleware, updateHabit);

router.delete("/:id", authMiddleware, deleteHabit);

router.patch("/:id/complete", authMiddleware, completeHabit);
export default router;
