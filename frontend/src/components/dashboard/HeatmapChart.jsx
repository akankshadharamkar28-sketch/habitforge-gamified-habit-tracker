const HeatmapChart = ({ data }) => {
  // Last 30 Days
  const days = [];

  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const formatted = date.toISOString().split("T")[0];

    const record = data.find(
      (item) => item.date === formatted
    );

    days.push({
      date: formatted,
      count: record ? record.count : 0,
    });
  }

  const getColor = (count) => {
    if (count >= 4) return "bg-green-700";
    if (count === 3) return "bg-green-500";
    if (count === 2) return "bg-green-400";
    if (count === 1) return "bg-green-300";

    return "bg-gray-200";
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-bold mb-2">
        Habit Activity Heatmap
      </h2>

      <p className="text-gray-500 text-sm mb-6">
        Last 30 Days
      </p>

      <div className="grid grid-cols-10 gap-2 justify-center">
        {days.map((day) => (
          <div
            key={day.date}
            title={`${day.date} : ${day.count} completions`}
            className={`
              w-5
              h-5
              rounded
              transition-all
              hover:scale-110
              ${getColor(day.count)}
            `}
          />
        ))}
      </div>

      <div className="flex items-center justify-end gap-2 mt-6 text-xs text-gray-500">
        <span>Less</span>

        <div className="w-4 h-4 rounded bg-gray-200"></div>
        <div className="w-4 h-4 rounded bg-green-300"></div>
        <div className="w-4 h-4 rounded bg-green-400"></div>
        <div className="w-4 h-4 rounded bg-green-500"></div>
        <div className="w-4 h-4 rounded bg-green-700"></div>

        <span>More</span>
      </div>
    </div>
  );
};

export default HeatmapChart;