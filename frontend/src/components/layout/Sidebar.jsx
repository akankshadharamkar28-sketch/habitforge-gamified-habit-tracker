import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
} from "lucide-react";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const navItemClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
      isActive
        ? "bg-violet-600 text-white"
        : "text-gray-700 hover:bg-violet-100"
    }`;

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
       className={`
fixed top-16 left-0 z-50
h-[calc(100vh-64px)]
w-64
border-r bg-white p-4
transform transition-transform duration-300
${sidebarOpen ? "translate-x-0" : "-translate-x-full"}

lg:static
lg:h-auto
lg:min-h-[calc(100vh-64px)]
lg:translate-x-0
lg:transform-none
lg:transition-none
lg:shrink-0
`}
      >
        <nav className="space-y-2">
          <NavLink
            to="/dashboard"
            className={navItemClass}
            onClick={() => setSidebarOpen(false)}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink
            to="/habits"
            className={navItemClass}
            onClick={() => setSidebarOpen(false)}
          >
            <ClipboardList size={20} />
            My Habits
          </NavLink>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;