import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import User from "../models/User.js";
import Habit from "../models/Habit.js";
import HabitLog from "../models/HabitLog.js";

await mongoose.connect(process.env.MONGODB_URI);

console.log("✅ MongoDB Connected");

const hashedPassword = await bcrypt.hash("demo123", 10);

await User.deleteOne({
  email: "demo@habitforge.com",
});

const demoUser = await User.create({
  name: "Demo User",
  email: "demo@habitforge.com",
  password: hashedPassword,

  xp: 850,
  level: 9,

  currentStreak: 15,
  longestStreak: 27,

  isPremium: true,
});

console.log("✅ Demo User Created");

const habits = await Habit.insertMany([
  {
    user: demoUser._id,
    title: "Drink Water",
    description: "Drink at least 3L water",
    category: "Health",
    frequency: "Daily",
    color: "#3B82F6",
    icon: "💧",
  },
  {
    user: demoUser._id,
    title: "Morning Walk",
    description: "30 minutes walk",
    category: "Fitness",
    frequency: "Daily",
    color: "#22C55E",
    icon: "🚶",
  },
  {
    user: demoUser._id,
    title: "Read Book",
    description: "Read 20 pages",
    category: "Study",
    frequency: "Daily",
    color: "#A855F7",
    icon: "📚",
  },
  {
    user: demoUser._id,
    title: "Meditation",
    description: "Meditate for 15 minutes",
    category: "Mindfulness",
    frequency: "Daily",
    color: "#F97316",
    icon: "🧘",
  },
  {
    user: demoUser._id,
    title: "Workout",
    description: "Exercise for 45 minutes",
    category: "Fitness",
    frequency: "Daily",
    color: "#EF4444",
    icon: "🏋️",
  },
]);

console.log("✅ Demo Habits Created");

const logs = [];

for (let i = 89; i >= 0; i--) {
  const date = new Date();

  date.setDate(date.getDate() - i);

  // Sunday ko rest day
  if (date.getDay() === 0) continue;

  habits.forEach((habit) => {
    // 80% completion rate
    if (Math.random() < 0.8) {
      logs.push({
        user: demoUser._id,
        habit: habit._id,
        completedAt: date,
      });
    }
  });
}

await HabitLog.insertMany(logs);

console.log(`✅ ${logs.length} Habit Logs Created`);

await mongoose.disconnect();

console.log("✅ Database Disconnected");
console.log("🎉 Demo Seeder Completed Successfully");

process.exit();