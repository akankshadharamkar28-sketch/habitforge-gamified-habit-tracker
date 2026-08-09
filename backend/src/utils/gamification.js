// ======================================
// Date and Streak Utilities
// ======================================

export const getStartOfDay = (date) => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  return start;
};

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const getStartOfWeek = (date) => {
  const start = getStartOfDay(date);

  // Monday is the first day of the week.
  const day = start.getDay();
  const daysSinceMonday = (day + 6) % 7;

  start.setDate(start.getDate() - daysSinceMonday);

  return start;
};

export const getCompletionPeriod = (frequency, date) => {
  if (frequency === "Weekly") {
    const weekStart = getStartOfWeek(date);

    return {
      periodKey: `weekly-${formatDate(weekStart)}`,
    };
  }

  const dayStart = getStartOfDay(date);

  return {
    periodKey: `daily-${formatDate(dayStart)}`,
  };
};

export const updateHabitStreak = (habit, completedAt) => {
  const currentPeriod =
    habit.frequency === "Weekly"
      ? getStartOfWeek(completedAt)
      : getStartOfDay(completedAt);

  if (!habit.lastCompletedDate) {
    habit.currentStreak = 1;
  } else {
    const previousPeriod =
      habit.frequency === "Weekly"
        ? getStartOfWeek(habit.lastCompletedDate)
        : getStartOfDay(habit.lastCompletedDate);

    const millisecondsDifference =
      currentPeriod.getTime() - previousPeriod.getTime();

    const periodDifference =
      habit.frequency === "Weekly"
        ? Math.round(
            millisecondsDifference /
              (7 * 24 * 60 * 60 * 1000)
          )
        : Math.round(
            millisecondsDifference /
              (24 * 60 * 60 * 1000)
          );

    if (periodDifference === 1) {
      habit.currentStreak += 1;
    } else if (periodDifference > 1) {
      habit.currentStreak = 1;
    }
  }

  habit.longestStreak = Math.max(
    habit.longestStreak,
    habit.currentStreak
  );

  habit.lastCompletedDate = completedAt;

  return habit;
};

// ======================================
// XP, Level, Badges and Achievements
// ======================================

export const calculateLevel = (xp) => {
  return Math.floor(xp / 100) + 1;
};

export const unlockBadges = (user) => {
  const badges = [...(user.badges || [])];

  if (user.xp >= 10 && !badges.includes("First Step")) {
    badges.push("First Step");
  }

  if (user.level >= 5 && !badges.includes("Beginner")) {
    badges.push("Beginner");
  }

  if (
    user.currentStreak >= 7 &&
    !badges.includes("Streak Master")
  ) {
    badges.push("Streak Master");
  }

  return badges;
};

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

export const applyGamification = (user, earnedXP = 10) => {
  user.xp += earnedXP;
  user.level = calculateLevel(user.xp);
  user.badges = unlockBadges(user);
  user.achievements = unlockAchievements(user);

  return user;
};