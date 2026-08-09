import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import User from "../models/User.js";
import Habit from "../models/Habit.js";
import HabitLog from "../models/HabitLog.js";

dotenv.config();

const DEMO_EMAIL = "demo@habitforge.com";

const getStartOfDay = (date) => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  return start;
};

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getStartOfWeek = (date) => {
  const start = getStartOfDay(date);
  const day = start.getDay();
  const daysSinceMonday = (day + 6) % 7;

  start.setDate(start.getDate() - daysSinceMonday);

  return start;
};

const seedDemoUser = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ MongoDB Connected");

    const existingDemoUser = await User.findOne({
      email: DEMO_EMAIL,
    });

    if (existingDemoUser) {
      await HabitLog.deleteMany({
        user: existingDemoUser._id,
      });

      await Habit.deleteMany({
        user: existingDemoUser._id,
      });

      await User.deleteOne({
        _id: existingDemoUser._id,
      });

      console.log("🧹 Previous demo data cleaned");
    }

    const hashedPassword = await bcrypt.hash("demo123", 10);

    const demoUser = await User.create({
      name: "Demo User",
      email: DEMO_EMAIL,
      password: hashedPassword,
      xp: 850,
      level: 9,
      currentStreak: 15,
      longestStreak: 27,
      badges: [
        "First Step",
        "Beginner",
        "Streak Master",
      ],
      achievements: [
        "100 XP Reached",
        "7 Day Streak",
        "Level 5 Reached",
      ],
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
        description: "Walk for 30 minutes",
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
        title: "Weekly Planning",
        description: "Plan goals for the upcoming week",
        category: "Work",
        frequency: "Weekly",
        color: "#EF4444",
        icon: "📅",
      },
    ]);

    console.log("✅ Demo Habits Created");

    const logs = [];
    const today = getStartOfDay(new Date());

    for (let i = 89; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);

      const dailyHabits = habits.filter(
        (habit) => habit.frequency === "Daily"
      );

      // Sunday is a rest day for daily habits.
      if (date.getDay() !== 0) {
        dailyHabits.forEach((habit, index) => {
          // Creates consistent but varied demo activity.
          const shouldComplete = (i + index * 2) % 5 !== 0;

          if (shouldComplete) {
            const completedAt = new Date(date);
            completedAt.setHours(8 + index, 30, 0, 0);

            logs.push({
              user: demoUser._id,
              habit: habit._id,
              completedAt,
              completedDate: getStartOfDay(completedAt),
              periodKey: `daily-${formatDate(completedAt)}`,
            });
          }
        });
      }

      const weeklyHabit = habits.find(
        (habit) => habit.frequency === "Weekly"
      );

      // Complete the Weekly habit once on most Mondays.
      if (
        weeklyHabit &&
        date.getDay() === 1 &&
        Math.floor(i / 7) % 5 !== 0
      ) {
        const completedAt = new Date(date);
        completedAt.setHours(10, 0, 0, 0);

        const weekStart = getStartOfWeek(completedAt);

        logs.push({
          user: demoUser._id,
          habit: weeklyHabit._id,
          completedAt,
          completedDate: getStartOfDay(completedAt),
          periodKey: `weekly-${formatDate(weekStart)}`,
        });
      }
    }

    await HabitLog.insertMany(logs);

    console.log(`✅ ${logs.length} Habit Logs Created`);
    console.log("🎉 Demo Seeder Completed Successfully");
    console.log("Demo Email: demo@habitforge.com");
    console.log("Demo Password: demo123");
  } catch (error) {
    console.error("❌ Demo seeder failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("✅ Database Disconnected");
  }
};

seedDemoUser();