// ======================================
// Calculate Level from XP
// ======================================

export const calculateLevel = (xp) => {
  return Math.floor(xp / 100) + 1;
};

// ======================================
// Check & Unlock Badges
// ======================================

export const unlockBadges = (user) => {
  const badges = [...user.badges];

  // First Step Badge
  if (user.xp >= 10 && !badges.includes("First Step")) {
    badges.push("First Step");
  }

  // Beginner Badge
  if (user.level >= 5 && !badges.includes("Beginner")) {
    badges.push("Beginner");
  }

  // Streak Master Badge
  if (user.currentStreak >= 7 && !badges.includes("Streak Master")) {
    badges.push("Streak Master");
  }

  return badges;
};
// ======================================
// Apply Gamification
// ======================================

// ======================================
// Apply Gamification
// ======================================

export const applyGamification = (user, earnedXP = 10) => {
  // Add XP
  user.xp += earnedXP;

  // Update Level
  user.level = calculateLevel(user.xp);

  // Unlock Badges
  user.badges = unlockBadges(user);

  // Unlock Achievements
  user.achievements = unlockAchievements(user);

  return user;
};
// ======================================
// Achievement Engine
// ======================================

export const unlockAchievements = (user) => {
  const achievements = [];

  if (user.xp >= 100) {
    achievements.push("100 XP Reached");
  }

  if (user.currentStreak >= 7) {
    achievements.push("7 Day Streak");
  }

  if (user.level >= 5) {
    achievements.push("Level 5 Reached");
  }

  return achievements;
};