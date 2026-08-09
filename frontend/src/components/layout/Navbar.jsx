import { LogOut, Menu } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Navbar = ({ setSidebarOpen }) => {
  const { user, logout } = useAuth();

  const initial = user?.name?.charAt(0).toUpperCase() || "U";

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-4 sm:px-6 shadow-sm">
      <div className="flex items-center">
        <button
          onClick={() => setSidebarOpen(true)}
          className="mr-3 rounded-lg p-2 hover:bg-gray-100 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={22} />
        </button>

        <h1 className="text-2xl font-bold text-violet-600">
          HabitForge
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="h-10 w-10 overflow-hidden rounded-full bg-violet-100 flex items-center justify-center font-bold text-violet-700">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={`${user.name}'s avatar`}
              className="h-full w-full object-cover"
            />
          ) : (
            initial
          )}
        </div>

        <div className="hidden sm:block text-right">
          <p className="font-semibold">{user?.name}</p>

          <p className="text-sm text-gray-500">
            Level {user?.level}
          </p>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 rounded-lg bg-red-500 px-3 sm:px-4 py-2 text-white transition hover:bg-red-600"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;