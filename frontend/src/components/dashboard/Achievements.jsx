const Achievements = ({ dashboard }) => {
  const badges = [];

  if (dashboard?.level >= 2) {
    badges.push("🌱 Beginner");
  }

  if (dashboard?.currentStreak >= 7) {
    badges.push("🔥 Consistent");
  }

  if (dashboard?.level >= 5) {
    badges.push("🏆 Habit Master");
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-bold mb-5">
        Achievements
      </h2>

      {badges.length === 0 ? (
        <p className="text-gray-500">
          No achievements unlocked yet.
        </p>
      ) : (
        <div className="flex flex-wrap gap-3">
          {badges.map((badge) => (
            <span
              key={badge}
              className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-medium"
            >
              {badge}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default Achievements;