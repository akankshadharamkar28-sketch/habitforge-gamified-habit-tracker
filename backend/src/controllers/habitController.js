import Habit from "../models/Habit.js";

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