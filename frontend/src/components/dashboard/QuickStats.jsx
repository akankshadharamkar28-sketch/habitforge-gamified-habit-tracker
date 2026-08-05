import { CheckCircle, Calendar, Flame } from "lucide-react";

const QuickStats = ({ dashboard }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-bold mb-5">
        Quick Stats
      </h2>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <CheckCircle
              className="text-green-500"
              size={22}
            />

            <span>Completed Today</span>
          </div>

          <span className="font-bold">
            {dashboard?.completedToday || 0}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Calendar
              className="text-blue-500"
              size={22}
            />

            <span>This Week</span>
          </div>

          <span className="font-bold">
            {dashboard?.weeklyProgress || 0}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Flame
              className="text-orange-500"
              size={22}
            />

            <span>Longest Streak</span>
          </div>

          <span className="font-bold">
            {dashboard?.longestStreak || 0}
          </span>
        </div>
      </div>
    </div>
  );
};

export default QuickStats;