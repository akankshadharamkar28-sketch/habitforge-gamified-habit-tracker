import mongoose from "mongoose";

const habitSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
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

    completedDates: [
      {
        type: Date,
      },
    ],

    isArchived: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Habit = mongoose.model("Habit", habitSchema);

export default Habit;