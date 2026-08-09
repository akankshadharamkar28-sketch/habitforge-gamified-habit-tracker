import mongoose from "mongoose";

const habitSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      enum: [
        "Health",
        "Fitness",
        "Study",
        "Work",
        "Personal",
        "Finance",
        "Mindfulness",
        "Other",
      ],
      default: "Personal",
    },

    icon: {
      type: String,
      default: "🎯",
    },

    color: {
      type: String,
      default: "#3B82F6",
    },

    frequency: {
      type: String,
      enum: ["Daily", "Weekly"],
      default: "Daily",
    },

    // Legacy history field.
    // Do not remove it yet; Task 2 will stop using it safely.
    completedDates: [
      {
        type: Date,
      },
    ],

    // Streak will now be maintained per habit.
    currentStreak: {
      type: Number,
      default: 0,
      min: 0,
    },

    longestStreak: {
      type: Number,
      default: 0,
      min: 0,
    },

    lastCompletedDate: {
      type: Date,
      default: null,
    },

    isArchived: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

habitSchema.index({ user: 1, isArchived: 1 });

const Habit = mongoose.model("Habit", habitSchema);

export default Habit;