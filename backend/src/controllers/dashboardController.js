import Habit from "../models/Habit.js";
import HabitLog from "../models/HabitLog.js";
import User from "../models/User.js";

export const getDashboardData = async (req, res) => {
  try {
    // Get logged in user
    const user = await User.findById(req.user._id);

    // Total Habits
    const totalHabits = await Habit.countDocuments({
      user: req.user._id,
      isArchived: false,
    });

    // Today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Completed Today
    const completedToday = await HabitLog.countDocuments({
      user: req.user._id,
      completedAt: {
        $gte: today,
      },
    });

    // Today's Progress
    const todaysProgress =
      totalHabits === 0
        ? 0
        : Math.round((completedToday / totalHabits) * 100);

        // 7 days ago
const lastWeek = new Date();
lastWeek.setDate(lastWeek.getDate() - 7);
lastWeek.setHours(0, 0, 0, 0);

// Weekly Progress
const weeklyProgress = await HabitLog.countDocuments({
  user: req.user._id,
  completedAt: {
    $gte: lastWeek,
  },
});

// Recent Habit Logs
const recentHabitLogs = await HabitLog.find({
  user: req.user._id,
})
  .populate("habit", "title icon color category")
  .sort({ completedAt: -1 })
  .limit(5);

  res.status(200).json({
  success: true,

  dashboard: {
    totalHabits,
    completedToday,
    currentStreak: user.currentStreak,
    longestStreak: user.longestStreak,
    xp: user.xp,
    level: user.level,
    todaysProgress,
    weeklyProgress,
    recentHabitLogs,
  },
});
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};