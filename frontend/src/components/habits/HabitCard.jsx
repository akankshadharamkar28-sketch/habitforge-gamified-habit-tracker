import { CheckCircle, Pencil, Trash2 } from "lucide-react";

const HabitCard = ({
  habit,
  onComplete,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 border hover:shadow-lg transition">
      {/* Header */}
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

      {/* Description */}
      <p className="text-gray-600 mt-4">
        {habit.description}
      </p>

      {/* Buttons */}
      <div className="flex justify-end gap-2 mt-5">
        <button
          onClick={() => onComplete(habit._id)}
          className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg"
        >
          <CheckCircle size={18} />
        </button>

        <button
          onClick={() => onEdit(habit)}
          className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg"
        >
          <Pencil size={18} />
        </button>

        <button
          onClick={() => onDelete(habit._id)}
          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default HabitCard;