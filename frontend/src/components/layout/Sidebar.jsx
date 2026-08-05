import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
} from "lucide-react";

const Sidebar = () => {
  const navItemClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
      isActive
        ? "bg-violet-600 text-white"
        : "text-gray-700 hover:bg-violet-100"
    }`;

  return (
    <aside className="min-h-[calc(100vh-64px)] w-64 border-r bg-white p-4">
      <nav className="space-y-2">
        <NavLink
          to="/dashboard"
          className={navItemClass}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to="/habits"
          className={navItemClass}
        >
          <ClipboardList size={20} />
          My Habits
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;