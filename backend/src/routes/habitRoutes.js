import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { createHabit, getHabits, updateHabit, deleteHabit, } from "../controllers/habitController.js";

const router = express.Router();

// Create Habit
router.post("/", authMiddleware, createHabit);
router.get("/", authMiddleware, getHabits);
router.put("/:id", authMiddleware, updateHabit);
router.delete("/:id", authMiddleware, deleteHabit);
export default router;