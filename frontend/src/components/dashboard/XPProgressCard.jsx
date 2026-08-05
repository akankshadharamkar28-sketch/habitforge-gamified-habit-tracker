const XPProgressCard = ({
  xp,
  level,
}) => {
  const currentLevelXP = (level - 1) * 100;
  const nextLevelXP = level * 100;

  const progress =
    ((xp - currentLevelXP) /
      (nextLevelXP - currentLevelXP)) *
    100;

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-bold">
        XP Progress
      </h2>

      <p className="text-gray-500 mt-1">
        Level {level}
      </p>

      <div className="w-full bg-gray-200 rounded-full h-4 mt-5">
        <div
          className="bg-violet-600 h-4 rounded-full transition-all duration-500"
          style={{
            width: `${Math.min(progress, 100)}%`,
          }}
        />
      </div>

      <p className="mt-3 text-sm text-gray-600">
        {xp} XP / {nextLevelXP} XP
      </p>
    </div>
  );
};

export default XPProgressCard;