const WeeklyProgress = ({ progress }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-bold mb-4">
        Weekly Progress
      </h2>

      <div className="flex items-center justify-between">
        <span className="text-gray-600">
          Habits Completed
        </span>

        <span className="text-3xl font-bold text-violet-600">
          {progress}
        </span>
      </div>

      <p className="mt-4 text-gray-500 text-sm">
        Total habit completions in the last 7 days.
      </p>
    </div>
  );
};

export default WeeklyProgress;