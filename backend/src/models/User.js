import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    avatar: {
      type: String,
      default: "",
    },

    xp: {
      type: Number,
      default: 0,
    },

    level: {
      type: Number,
      default: 1,
    },

    currentStreak: {
      type: Number,
      default: 0,
    },

    longestStreak: {
      type: Number,
      default: 0,
    },

    lastCompletedDate: {
      type: Date,
      default: null,
    },

    badges: [
      {
        type: String,
      },
    ],

    achievements: [
  {
    type: String,
  },
],

    isPremium: {
      type: Boolean,
      default: false,
    },
    premiumExpiresAt: {
  type: Date,
  default: null,
},
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

export default User;
