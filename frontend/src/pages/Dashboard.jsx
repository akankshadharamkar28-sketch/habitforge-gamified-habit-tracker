import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import {
  getDashboardData,
  getAnalyticsData,
  getHeatmapData,
} from "../services/dashboardService";
import WelcomeCard from "../components/dashboard/WelcomeCard";
import StatsCard from "../components/dashboard/StatsCard";
import ProgressCard from "../components/dashboard/ProgressCard";
import RecentActivity from "../components/dashboard/RecentActivity";
import WeeklyProgress from "../components/dashboard/WeeklyProgress";
import XPProgressCard from "../components/dashboard/XPProgressCard";
import WeeklyActivityChart from "../components/dashboard/WeeklyActivityChart";
import QuickStats from "../components/dashboard/QuickStats";
import Achievements from "../components/dashboard/Achievements";
import WeeklyLineChart from "../components/dashboard/WeeklyLineChart";
import MonthlyLineChart from "../components/dashboard/MonthlyLineChart";
import HeatmapChart from "../components/dashboard/HeatmapChart";

import { Flame, Trophy, Target, Star, } from "lucide-react";

const Dashboard = () => {
 const { token } = useAuth();

const [dashboard, setDashboard] = useState(null);
const [weeklyData, setWeeklyData] = useState([]);
const [monthlyData, setMonthlyData] = useState([]);
const [heatmapData, setHeatmapData] = useState([]);
const [loading, setLoading] = useState(true);
const fetchDashboard = async () => {
  try {
    const [dashboardResponse, analyticsResponse] =
      await Promise.all([
        getDashboardData(token),
        getAnalyticsData(token),
      ]);

    setDashboard(dashboardResponse.dashboard);

    setWeeklyData(
      analyticsResponse.analytics.weeklyData
    );

    setMonthlyData(
      analyticsResponse.analytics.monthlyData
    );

    if (dashboardResponse.dashboard.isPremium) {
      const heatmapResponse = await getHeatmapData(token);

      setHeatmapData(heatmapResponse.heatmapData);
    } else {
      setHeatmapData([]);
    }
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  if (token) {
    fetchDashboard();
  }
}, [token]);
if (loading) {
  return (
    <DashboardLayout>
      <p>Loading Dashboard...</p>
    </DashboardLayout>
  );
}

return (
  <DashboardLayout>
    <div className="space-y-4 sm:space-y-6">
      <WelcomeCard />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        <StatsCard
          title="Current Streak"
         value={dashboard?.currentStreak || 0}
          icon={<Flame size={28} />}
          color="bg-orange-500"
        />
        <StatsCard
  title="Total Habits"
  value={dashboard?.totalHabits || 0}
  icon={<Target size={28} />}
  color="bg-blue-500"
/>

        <StatsCard
          title="Level"
         value={dashboard?.level || 1}
          icon={<Trophy size={28} />}
          color="bg-green-500"
        />
        <StatsCard
  title="Total XP"
  value={dashboard?.xp || 0}
  icon={<Star size={28} />}
  color="bg-yellow-500"
/>

      </div>
       <ProgressCard
      progress={dashboard?.todaysProgress || 0}
    />
    <XPProgressCard
  xp={dashboard?.xp || 0}
  level={dashboard?.level || 1}
/>
<WeeklyActivityChart
  weeklyProgress={dashboard?.weeklyProgress || 0}
/>
<WeeklyLineChart
  data={weeklyData}
/>
<MonthlyLineChart
  data={monthlyData}
/>
{dashboard?.isPremium ? (
  <HeatmapChart
    data={heatmapData}
  />
) : (
  <div className="bg-white rounded-2xl shadow-md p-8 text-center">
    <h2 className="text-2xl font-bold mb-3">
      🔒 Premium Analytics
    </h2>

    <p className="text-gray-500 mb-6">
      GitHub-style Heatmap is available only
      for Premium users.
    </p>

    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition">
      Upgrade to Premium
    </button>
  </div>
)}
    <WeeklyProgress
  progress={dashboard?.weeklyProgress || 0}
/>
    <RecentActivity
  activities={dashboard?.recentHabitLogs || []}
/>
<QuickStats
  dashboard={dashboard}
/>
<Achievements
  badges={dashboard?.badges || []}
  achievements={dashboard?.achievements || []}
/>
    </div>
  </DashboardLayout>
);
};

export default Dashboard;