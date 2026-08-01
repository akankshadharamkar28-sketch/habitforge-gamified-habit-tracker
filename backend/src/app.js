import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import habitRoutes from "./routes/habitRoutes.js";
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("HabitForge API is Running...");
});

// Auth Routes
app.use("/api/auth", authRoutes);
app.use("/api/habits", habitRoutes);
export default app;