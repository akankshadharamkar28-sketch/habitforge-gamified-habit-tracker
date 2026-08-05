const WeeklyActivityChart = ({
  weeklyProgress,
}) => {
  const progress = Math.min(
    weeklyProgress * 10,
    100
  );

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-bold">
        Weekly Activity
      </h2>

      <p className="text-gray-500 mt-1">
        Habits completed this week
      </p>

      <div className="mt-6">
        <div className="w-full bg-gray-200 rounded-full h-5">
          <div
            className="bg-green-500 h-5 rounded-full transition-all duration-700"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <p className="mt-3 text-sm text-gray-600">
          {weeklyProgress} Habits Completed
        </p>
      </div>
    </div>
  );
};

export default WeeklyActivityChart;