const badgeDetails = {
  "First Step": {
    icon: "🌱",
    description: "Completed your first habit",
  },
  Beginner: {
    icon: "⭐",
    description: "Reached Level 5",
  },
  "Streak Master": {
    icon: "🔥",
    description: "Maintained a 7-period streak",
  },
};

const achievementDetails = {
  "100 XP Reached": {
    icon: "⚡",
    description: "Earned 100 XP",
  },
  "7 Day Streak": {
    icon: "🔥",
    description: "Completed habits for 7 consecutive periods",
  },
  "Level 5 Reached": {
    icon: "🏆",
    description: "Reached Level 5",
  },
};

const AchievementItem = ({ icon, title, description }) => (
  <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-4">
    <div className="flex items-center gap-3">
      <span className="text-2xl">{icon}</span>

      <div>
        <p className="font-semibold text-gray-800">{title}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </div>
  </div>
);

const Achievements = ({ badges, achievements }) => {
  const hasUnlocks =
    badges.length > 0 || achievements.length > 0;

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-bold mb-5">
        Achievements & Badges
      </h2>

      {!hasUnlocks ? (
        <p className="text-gray-500">
          Complete habits to unlock your first badge.
        </p>
      ) : (
        <div className="space-y-6">
          {badges.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-semibold text-gray-600">
                BADGES
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {badges.map((badge) => {
                  const details =
                    badgeDetails[badge] || {
                      icon: "🏅",
                      description: "Unlocked badge",
                    };

                  return (
                    <AchievementItem
                      key={badge}
                      icon={details.icon}
                      title={badge}
                      description={details.description}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {achievements.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-semibold text-gray-600">
                ACHIEVEMENTS
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {achievements.map((achievement) => {
                  const details =
                    achievementDetails[achievement] || {
                      icon: "✨",
                      description: "Achievement unlocked",
                    };

                  return (
                    <AchievementItem
                      key={achievement}
                      icon={details.icon}
                      title={achievement}
                      description={details.description}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Achievements;