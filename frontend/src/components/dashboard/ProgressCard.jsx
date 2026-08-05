const ProgressCard = ({ progress }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">
          Today's Progress
        </h2>

        <span className="font-semibold text-violet-600">
          {progress}%
        </span>
      </div>

      <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-violet-600 transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <p className="text-gray-500 mt-3 text-sm">
        Keep completing your habits to reach 100% today.
      </p>
    </div>
  );
};

export default ProgressCard;