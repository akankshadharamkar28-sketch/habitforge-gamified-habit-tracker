import Habit from "../models/Habit.js";
import User from "../models/User.js";
import HabitLog from "../models/HabitLog.js";
import { applyGamification } from "../utils/gamification.js";
import { Parser } from "json2csv";
// ====================================
// Create Habit
// POST /api/habits
// ====================================

export const createHabit = async (req, res) => {
  try {
    const { title, description, category, icon, color, frequency } = req.body;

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
    // Validation
    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Habit title is required",
      });
    }

    // Create Habit
    const habit = await Habit.create({
      user: req.user._id,
      title,
      description,
      category,
      icon,
      color,
      frequency,
    });

    res.status(201).json({
      success: true,
      message: "Habit created successfully",
      habit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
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
    const habit = await Habit.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      req.body,
      {
        new: true,
        runValidators: true,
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
      message: "Habit updated successfully",
      habit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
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

// ====================================
// Complete Habit
// PATCH /api/habits/:id/complete
// ====================================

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

    const today = new Date().toDateString();

    const alreadyCompleted = habit.completedDates.some(
      (date) => new Date(date).toDateString() === today,
    );

    if (alreadyCompleted) {
      return res.status(400).json({
        success: false,
        message: "Habit already completed today",
      });
    }

    habit.completedDates.push(new Date());
    await habit.save();
    // Save Habit Log
    await HabitLog.create({
      user: req.user._id,
      habit: habit._id,
    });
    // Get current user
    const user = await User.findById(req.user._id);

    // Today's date
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    // Last completed date
    const lastDate = user.lastCompletedDate
      ? new Date(user.lastCompletedDate)
      : null;

    if (lastDate) {
      lastDate.setHours(0, 0, 0, 0);
    }

    // Update streak
    if (!lastDate) {
      // First completion
      user.currentStreak = 1;
    } else {
      let expectedDays = 1;

      // Weekly habits should be completed every 7 days
      if (habit.frequency === "Weekly") {
        expectedDays = 7;
      }

      const diffDays = Math.floor(
        (currentDate - lastDate) / (1000 * 60 * 60 * 24),
      );

      if (diffDays === expectedDays) {
        user.currentStreak += 1;
      } else if (diffDays > expectedDays) {
        user.currentStreak = 1;
      }
    }
    // Update longest streak
    if (user.currentStreak > user.longestStreak) {
      user.longestStreak = user.currentStreak;
    }

    // Save today's completion date
    user.lastCompletedDate = new Date();

    // Apply Gamification
    applyGamification(user);

    // Save user
    await user.save();
    res.status(200).json({
      success: true,
      message: "Habit completed! +10 XP",
      habit,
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

    const formattedHabits = habits.map((habit) => ({
      Title: habit.title,
      Description: habit.description,
      Category: habit.category,
      Frequency: habit.frequency,
      CompletedDays: habit.completedDates.length,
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