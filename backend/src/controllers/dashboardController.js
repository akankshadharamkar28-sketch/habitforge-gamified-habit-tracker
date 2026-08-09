import Habit from "../models/Habit.js";
import HabitLog from "../models/HabitLog.js";
import User from "../models/User.js";

const ANALYTICS_TIMEZONE =
  process.env.ANALYTICS_TIMEZONE || "Asia/Kolkata";

const getStartOfDay = (date = new Date()) => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  return start;
};

const getDateKey = (date) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: ANALYTICS_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const values = Object.fromEntries(
    parts
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
};

const getCompletionCounts = async (userId, startDate) => {
  const results = await HabitLog.aggregate([
    {
      $match: {
        user: userId,
        completedAt: { $gte: startDate },
      },
    },
    {
      $group: {
        _id: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$completedAt",
            timezone: ANALYTICS_TIMEZONE,
          },
        },
        completed: { $sum: 1 },
      },
    },
    {
      $sort: { _id: 1 },
    },
  ]);

  return new Map(
    results.map((item) => [item._id, item.completed])
  );
};

const buildDailySeries = (days, completionCounts, labelType) => {
  const series = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const dateKey = getDateKey(date);

    const label =
      labelType === "weekday"
        ? new Intl.DateTimeFormat("en-US", {
            timeZone: ANALYTICS_TIMEZONE,
            weekday: "short",
          }).format(date)
        : new Intl.DateTimeFormat("en-US", {
            timeZone: ANALYTICS_TIMEZONE,
            month: "short",
            day: "numeric",
          }).format(date);

    series.push({
      date: dateKey,
      day: label,
      completed: completionCounts.get(dateKey) || 0,
    });
  }

  return series;
};

export const getDashboardData = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const totalHabits = await Habit.countDocuments({
      user: req.user._id,
      isArchived: false,
    });

    const today = getStartOfDay();

    const completedToday = await HabitLog.countDocuments({
      user: req.user._id,
      completedAt: { $gte: today },
    });

    const todaysProgress =
      totalHabits === 0
        ? 0
        : Math.min(
            100,
            Math.round((completedToday / totalHabits) * 100)
          );

    const weekStart = getStartOfDay();
    weekStart.setDate(weekStart.getDate() - 6);

    const weeklyProgress = await HabitLog.countDocuments({
      user: req.user._id,
      completedAt: { $gte: weekStart },
    });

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
       isPremium: user.isPremium,
avatar: user.avatar,
badges: user.badges,
achievements: user.achievements,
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

export const getAnalyticsData = async (req, res) => {
  try {
    const thirtyDaysAgo = getStartOfDay();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 29);

    const [completionCounts, activeHabitCount] =
      await Promise.all([
        getCompletionCounts(
          req.user._id,
          thirtyDaysAgo
        ),
        Habit.countDocuments({
          user: req.user._id,
          isArchived: false,
        }),
      ]);

    const weeklyData = buildDailySeries(
      7,
      completionCounts,
      "weekday"
    );

    const monthlyData = buildDailySeries(
      30,
      completionCounts,
      "monthDay"
    ).map((day) => ({
      ...day,
      completionRate:
        activeHabitCount === 0
          ? 0
          : Math.min(
              100,
              Math.round(
                (day.completed / activeHabitCount) * 100
              )
            ),
    }));

    res.status(200).json({
      success: true,
      analytics: {
        weeklyData,
        monthlyData,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getHeatmapData = async (req, res) => {
  try {
    const oneYearAgo = getStartOfDay();
    oneYearAgo.setDate(oneYearAgo.getDate() - 364);

    const completionCounts = await getCompletionCounts(
      req.user._id,
      oneYearAgo
    );

    const heatmapData = [];

    for (let i = 364; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const dateKey = getDateKey(date);

      heatmapData.push({
        date: dateKey,
        count: completionCounts.get(dateKey) || 0,
      });
    }

    res.status(200).json({
      success: true,
      heatmapData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};