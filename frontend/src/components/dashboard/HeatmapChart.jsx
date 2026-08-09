const HeatmapChart = ({ data }) => {
  const getColor = (count) => {
    if (count >= 6) return "bg-green-800";
    if (count >= 4) return "bg-green-700";
    if (count >= 3) return "bg-green-500";
    if (count >= 2) return "bg-green-400";
    if (count >= 1) return "bg-green-300";

    return "bg-gray-200";
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-bold mb-2">
        Habit Activity Heatmap
      </h2>

      <p className="text-gray-500 text-sm mb-6">
        Your activity over the last 365 days
      </p>

      <div className="overflow-x-auto pb-2">
        <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[720px]">
          {data.map((day) => (
            <div
              key={day.date}
              title={`${day.date}: ${day.count} completion(s)`}
              className={`w-3 h-3 sm:w-4 sm:h-4 rounded-sm transition-transform hover:scale-125 ${getColor(
                day.count
              )}`}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 mt-6 text-xs text-gray-500">
        <span>Less</span>

        <div className="w-4 h-4 rounded bg-gray-200" />
        <div className="w-4 h-4 rounded bg-green-300" />
        <div className="w-4 h-4 rounded bg-green-400" />
        <div className="w-4 h-4 rounded bg-green-500" />
        <div className="w-4 h-4 rounded bg-green-700" />
        <div className="w-4 h-4 rounded bg-green-800" />

        <span>More</span>
      </div>
    </div>
  );
};

export default HeatmapChart;