import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { getDashboardData } from "../services/dashboardService";
import WelcomeCard from "../components/dashboard/WelcomeCard";
import StatsCard from "../components/dashboard/StatsCard";
import ProgressCard from "../components/dashboard/ProgressCard";
import RecentActivity from "../components/dashboard/RecentActivity";
import WeeklyProgress from "../components/dashboard/WeeklyProgress";
import XPProgressCard from "../components/dashboard/XPProgressCard";
import WeeklyActivityChart from "../components/dashboard/WeeklyActivityChart";
import QuickStats from "../components/dashboard/QuickStats";
import Achievements from "../components/dashboard/Achievements";


import { Flame, Trophy, Target, Star, } from "lucide-react";

const Dashboard = () => {
 const { token } = useAuth();

const [dashboard, setDashboard] = useState(null);
const [loading, setLoading] = useState(true);
const fetchDashboard = async () => {
  try {
    const data = await getDashboardData(token);

    setDashboard(data.dashboard);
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
    <div className="space-y-6">
      <WelcomeCard />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
  dashboard={dashboard}
/>
    </div>
  </DashboardLayout>
);
};

export default Dashboard;