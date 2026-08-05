import { useAuth } from "../../context/AuthContext";

const WelcomeCard = () => {
  const { user } = useAuth();

  return (
    <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-8 text-white shadow-lg">
      <h1 className="text-3xl font-bold">
        Welcome back, {user?.name || "User"} 👋
      </h1>

      <p className="mt-3 text-violet-100">
        Keep building your habits consistently.
        Small actions every day lead to big results.
        🚀
      </p>
    </div>
  );
};

export default WelcomeCard;