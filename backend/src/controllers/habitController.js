import Habit from "../models/Habit.js";
import User from "../models/User.js";
import HabitLog from "../models/HabitLog.js";
import {
  applyGamification,
  getStartOfDay,
  getCompletionPeriod,
  updateHabitStreak,
} from "../utils/gamification.js";
import { Parser } from "json2csv";


const VALID_CATEGORIES = [
  "Health",
  "Fitness",
  "Study",
  "Work",
  "Personal",
  "Finance",
  "Mindfulness",
  "Other",
];

const VALID_FREQUENCIES = ["Daily", "Weekly"];

const getAllowedHabitData = (body) => {
  const allowedFields = [
    "title",
    "description",
    "category",
    "icon",
    "color",
    "frequency",
  ];

  const habitData = {};

  allowedFields.forEach((field) => {
    if (body[field] !== undefined) {
      habitData[field] =
        typeof body[field] === "string"
          ? body[field].trim()
          : body[field];
    }
  });

  return habitData;
};

const validateHabitData = (habitData, isCreating = false) => {
  if (
    isCreating &&
    (!habitData.title || habitData.title.length === 0)
  ) {
    return "Habit title is required.";
  }

  if (
    habitData.title !== undefined &&
    (!habitData.title || habitData.title.length > 100)
  ) {
    return "Habit title must be between 1 and 100 characters.";
  }

  if (
    habitData.description !== undefined &&
    (typeof habitData.description !== "string" ||
      habitData.description.length > 500)
  ) {
    return "Description must be less than 500 characters.";
  }

  if (
    habitData.category !== undefined &&
    !VALID_CATEGORIES.includes(habitData.category)
  ) {
    return "Please choose a valid habit category.";
  }

  if (
    habitData.frequency !== undefined &&
    !VALID_FREQUENCIES.includes(habitData.frequency)
  ) {
    return "Frequency must be Daily or Weekly.";
  }

  if (
    habitData.color !== undefined &&
    !/^#([0-9A-Fa-f]{3}){1,2}$/.test(habitData.color)
  ) {
    return "Please choose a valid color.";
  }

  if (
    habitData.icon !== undefined &&
    (typeof habitData.icon !== "string" ||
      habitData.icon.length > 20)
  ) {
    return "Icon must be a short text or emoji.";
  }

  return null;
};
// ====================================
// Create Habit
// POST /api/habits
// ====================================
export const createHabit = async (req, res) => {
  try {
    const habitData = getAllowedHabitData(req.body);

    const validationError = validateHabitData(
      habitData,
      true
    );

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const user = await User.findById(req.user._id);

    const totalHabits = await Habit.countDocuments({
      user: req.user._id,
      isArchived: false,
    });

    if (!user.isPremium && totalHabits >= 5) {
      return res.status(403).json({
        success: false,
        message:
          "Free users can create only 5 habits. Upgrade to Premium for unlimited habits.",
      });
    }

    const habit = await Habit.create({
      user: req.user._id,
      ...habitData,
    });

    res.status(201).json({
      success: true,
      message: "Habit created successfully",
      habit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to create habit. Please try again.",
    });
  }
};
// ====================================
// Get All Habits
// GET /api/habits
// ====================================

export const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({
      user: req.user._id,
      isArchived: false,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: habits.length,
      habits,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ====================================
// Update Habit
// PUT /api/habits/:id
// ====================================

export const updateHabit = async (req, res) => {
  try {
    const habitData = getAllowedHabitData(req.body);

    if (Object.keys(habitData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid habit fields were provided.",
      });
    }

    const validationError = validateHabitData(habitData);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!habit) {
      return res.status(404).json({
        success: false,
        message: "Habit not found",
      });
    }

    const frequencyChanged =
      habitData.frequency &&
      habitData.frequency !== habit.frequency;

    Object.assign(habit, habitData);

    // Daily and Weekly streaks use different periods.
    // Reset only this habit's streak if its frequency changes.
    if (frequencyChanged) {
      habit.currentStreak = 0;
      habit.longestStreak = 0;
      habit.lastCompletedDate = null;
    }

    await habit.save();

    res.status(200).json({
      success: true,
      message: "Habit updated successfully",
      habit,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid habit ID.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Unable to update habit. Please try again.",
    });
  }
};

// ====================================
// Delete Habit (Soft Delete)
// DELETE /api/habits/:id
// ====================================

export const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      {
        isArchived: true,
      },
      {
        new: true,
      },
    );

    if (!habit) {
      return res.status(404).json({
        success: false,
        message: "Habit not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Habit deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const completeHabit = async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id,
      isArchived: false,
    });

    if (!habit) {
      return res.status(404).json({
        success: false,
        message: "Habit not found",
      });
    }

    const completedAt = new Date();

    const { periodKey } = getCompletionPeriod(
      habit.frequency,
      completedAt
    );

    const alreadyCompleted = await HabitLog.exists({
      user: req.user._id,
      habit: habit._id,
      periodKey,
    });

    if (alreadyCompleted) {
      const message =
        habit.frequency === "Weekly"
          ? "This weekly habit is already completed for this week."
          : "This daily habit is already completed today.";

      return res.status(400).json({
        success: false,
        message,
      });
    }

    try {
      await HabitLog.create({
        user: req.user._id,
        habit: habit._id,
        completedAt,
        completedDate: getStartOfDay(completedAt),
        periodKey,
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({
          success: false,
          message:
            "This habit has already been completed for the current period.",
        });
      }

      throw error;
    }

    updateHabitStreak(habit, completedAt);
    await habit.save();

    const user = await User.findById(req.user._id);

    const bestStreakHabit = await Habit.findOne({
      user: req.user._id,
      isArchived: false,
    }).sort({ currentStreak: -1 });

    user.currentStreak = bestStreakHabit?.currentStreak || 0;

    user.longestStreak = Math.max(
      user.longestStreak,
      habit.longestStreak
    );

    user.lastCompletedDate = completedAt;

    applyGamification(user);
    await user.save();

    res.status(200).json({
      success: true,
      message: "Habit completed! +10 XP",
      habit,
      gamification: {
        xp: user.xp,
        level: user.level,
        badges: user.badges,
        currentStreak: user.currentStreak,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ====================================
// Export Habits CSV
// GET /api/habits/export
// ====================================

export const exportHabitsCSV = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user.isPremium) {
      return res.status(403).json({
        success: false,
        message: "This feature is available for Premium users only.",
      });
    }

    const habits = await Habit.find({
      user: req.user._id,
      isArchived: false,
    });

    const habitIds = habits.map((habit) => habit._id);

    const completionCounts = await HabitLog.aggregate([
      {
        $match: {
          user: req.user._id,
          habit: { $in: habitIds },
        },
      },
      {
        $group: {
          _id: "$habit",
          completedDays: { $sum: 1 },
        },
      },
    ]);

    const completionCountByHabit = new Map(
      completionCounts.map((item) => [
        item._id.toString(),
        item.completedDays,
      ])
    );

    const formattedHabits = habits.map((habit) => ({
      Title: habit.title,
      Description: habit.description,
      Category: habit.category,
      Frequency: habit.frequency,
      CompletedDays:
        completionCountByHabit.get(habit._id.toString()) || 0,
      CurrentStreak: habit.currentStreak,
      LongestStreak: habit.longestStreak,
      CreatedAt: habit.createdAt.toLocaleDateString(),
    }));

    const parser = new Parser();

    const csv = parser.parse(formattedHabits);

    res.header("Content-Type", "text/csv");
    res.attachment("habits.csv");

    return res.send(csv);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};