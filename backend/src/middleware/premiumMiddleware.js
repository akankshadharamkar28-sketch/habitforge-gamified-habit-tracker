import User from "../models/User.js";

const premiumMiddleware = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!user.isPremium) {
      return res.status(403).json({
        success: false,
        message: "This feature is available for Premium users only.",
      });
    }

    if (
      user.premiumExpiresAt &&
      user.premiumExpiresAt < new Date()
    ) {
      user.isPremium = false;
      user.premiumExpiresAt = null;

      await user.save();

      return res.status(403).json({
        success: false,
        message: "Your Premium subscription has expired.",
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export default premiumMiddleware;