import { Plus } from "lucide-react";

const AddHabitButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="
        fixed
        bottom-8
        right-8
        w-16
        h-16
        rounded-full
        bg-violet-600
        hover:bg-violet-700
        text-white
        shadow-2xl
        flex
        items-center
        justify-center
        transition-all
        duration-300
        hover:scale-110
        active:scale-95
        z-50
      "
    >
      <Plus size={30} />
    </button>
  );
};

export default AddHabitButton;