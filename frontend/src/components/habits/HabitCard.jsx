import {
  CheckCircle,
  Pencil,
  Trash2,
  Sparkles,
} from "lucide-react";

const HabitCard = ({
  habit,
  onComplete,
  onEdit,
  onDelete,
  isCompleting,
  isCompleted,
  isCelebrating,
}) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-md p-5 border transition-all duration-300 ${
        isCelebrating
          ? "habit-complete-pop border-green-400 shadow-green-200"
          : "hover:shadow-lg"
      }`}
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl"
            style={{ backgroundColor: habit.color }}
          >
            {habit.icon}
          </div>

          <div>
            <h3 className="font-bold text-lg">
              {habit.title}
            </h3>

            <p className="text-sm text-gray-500">
              {habit.category}
            </p>
          </div>
        </div>

        <span className="text-xs bg-violet-100 text-violet-700 px-3 py-1 rounded-full">
          {habit.frequency}
        </span>
      </div>

      <p className="text-gray-600 mt-4">
        {habit.description}
      </p>

      {isCelebrating && (
        <div className="habit-xp-burst mt-4 flex items-center gap-2 font-semibold text-green-600">
          <Sparkles size={18} />
          +10 XP earned!
        </div>
      )}

      <div className="flex justify-end gap-2 mt-5">
        <button
          onClick={() => onComplete(habit._id)}
          disabled={isCompleting || isCompleted}
          title={
            isCompleted
              ? "Completed for this period"
              : "Complete habit"
          }
          className={`flex items-center gap-2 text-white px-3 py-2 rounded-lg transition ${
            isCompleted
              ? "bg-green-700 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600"
          } disabled:opacity-70`}
        >
          <CheckCircle
            size={18}
            className={isCompleting ? "animate-spin" : ""}
          />

          <span className="hidden sm:inline">
            {isCompleting
              ? "Completing..."
              : isCompleted
              ? "Completed"
              : "Complete"}
          </span>
        </button>

        <button
          onClick={() => onEdit(habit)}
          className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg"
          aria-label={`Edit ${habit.title}`}
        >
          <Pencil size={18} />
        </button>

        <button
          onClick={() => onDelete(habit._id)}
          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg"
          aria-label={`Delete ${habit.title}`}
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default HabitCard;