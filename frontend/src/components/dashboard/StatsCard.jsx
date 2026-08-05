const StatsCard = ({
  title,
  value,
  icon,
  color = "bg-violet-500",
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>
        </div>

        <div
          className={`${color} text-white p-4 rounded-xl`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;