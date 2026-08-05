import { Inbox } from "lucide-react";

const EmptyState = ({ onAddHabit }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-10 text-center">
      <Inbox
        size={70}
        className="mx-auto text-gray-400"
      />

      <h2 className="text-2xl font-bold mt-5">
        No Habits Found
      </h2>

      <p className="text-gray-500 mt-2">
        Try changing your filters or create
        your first habit.
      </p>

      <button
        onClick={onAddHabit}
        className="mt-6 bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-xl transition"
      >
        + Create New Habit
      </button>
    </div>
  );
};

export default EmptyState;