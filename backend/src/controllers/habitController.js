import Habit from "../models/Habit.js";
import User from "../models/User.js";
import HabitLog from "../models/HabitLog.js";
// ====================================
// Create Habit
// POST /api/habits
// ====================================

export const createHabit = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      icon,
      color,
      frequency,
    } = req.body;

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
      }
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
      }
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
      (date) => new Date(date).toDateString() === today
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
  // First habit ever
  user.currentStreak = 1;
} else {
  const diffDays = Math.floor(
    (currentDate - lastDate) / (1000 * 60 * 60 * 24)
  );

  if (diffDays === 1) {
    // Consecutive day
    user.currentStreak += 1;
  } else if (diffDays > 1) {
    // Missed one or more days
    user.currentStreak = 1;
  }
  // diffDays === 0 means already completed today,
  // streak remains unchanged
}

// Update longest streak
if (user.currentStreak > user.longestStreak) {
  user.longestStreak = user.currentStreak;
}

// Save today's completion date
user.lastCompletedDate = new Date();

// Add XP
user.xp += 10;

// Calculate Level
user.level = Math.floor(user.xp / 100) + 1;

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