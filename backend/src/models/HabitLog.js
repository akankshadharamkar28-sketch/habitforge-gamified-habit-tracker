import mongoose from "mongoose";

const habitLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    habit: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Habit",
      required: true,
      index: true,
    },

    // Exact date/time when user completed the habit
    completedAt: {
      type: Date,
      default: Date.now,
    },

    // This will store the normalized completion day.
    // It will be used for reliable daily/weekly calculations.
    completedDate: {
      type: Date,
      default: Date.now,
    },

    // Examples:
    // Daily:  "daily-2026-08-08"
    // Weekly: "weekly-2026-08-03"
    // Task 2 will set this value during check-in.
    periodKey: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate check-ins for the same habit in the same daily/weekly period.
// Old records without periodKey remain safe because this is a partial index.
habitLogSchema.index(
  { user: 1, habit: 1, periodKey: 1 },
  {
    unique: true,
    partialFilterExpression: {
      periodKey: { $type: "string" },
    },
  }
);

habitLogSchema.index({ user: 1, habit: 1, completedDate: -1 });

const HabitLog = mongoose.model("HabitLog", habitLogSchema);

export default HabitLog;