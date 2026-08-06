import {
  CheckCircle,
  Calendar,
  Flame,
  Download,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { exportHabitsCSV } from "../../services/habitService";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const QuickStats = ({ dashboard }) => {
  const { token } = useAuth();

const navigate = useNavigate();

const handleExport = async () => {
  try {
    const response = await exportHabitsCSV(token);

    const url = window.URL.createObjectURL(
      new Blob([response.data])
    );

    const link = document.createElement("a");

    link.href = url;

    link.setAttribute(
      "download",
      "habits.csv"
    );

    document.body.appendChild(link);

    link.click();

    link.remove();

    toast.success("CSV Exported Successfully");

  } catch (error) {

    if (error.response?.status === 403) {

      toast.error(
        "Upgrade to Premium to export CSV."
      );

      setTimeout(() => {
        navigate("/upgrade");
      }, 1500);

      return;
    }

    toast.error("Export Failed");
  }
};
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
        <div className="mt-6">
  <button
    onClick={handleExport}
    className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition"
  >
    <Download size={20} />
    Export CSV
  </button>
</div>
      </div>
    </div>
  );

};

export default QuickStats;