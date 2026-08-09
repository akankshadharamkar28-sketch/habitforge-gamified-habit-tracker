import { useEffect, useState } from "react";

import DashboardLayout from "../components/layout/DashboardLayout";
import HabitCard from "../components/habits/HabitCard";

import { getHabits, createHabit, updateHabit,  deleteHabit, completeHabit, } from "../services/habitService";
import { useAuth } from "../context/AuthContext";
import AddHabitButton from "../components/habits/AddHabitButton";
import AddHabitModal from "../components/habits/AddHabitModal";
import HabitForm from "../components/habits/HabitForm";
import SearchBar from "../components/habits/SearchBar";
import CategoryFilter from "../components/habits/CategoryFilter";
import FrequencyFilter from "../components/habits/FrequencyFilter";
import SortFilter from "../components/habits/SortFilter";
import EmptyState from "../components/habits/EmptyState";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const Habits = () => {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
const [creating, setCreating] = useState(false);
const [searchTerm, setSearchTerm] = useState("");
const [category, setCategory] = useState("All");
const [frequency, setFrequency] = useState("All");
const [sortBy, setSortBy] = useState("newest");
const [editingHabit, setEditingHabit] = useState(null);
const [updating, setUpdating] = useState(false);
const [completingHabitId, setCompletingHabitId] = useState(null);
const [celebratingHabitId, setCelebratingHabitId] = useState(null);
const [completedHabitIds, setCompletedHabitIds] = useState([]);


  const fetchHabits = async () => {
    try {
      const data = await getHabits(token);
      setHabits(data.habits);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (token) {
      fetchHabits();
    }
  }, [token]);
  const handleCreateHabit = async (habitData) => {
  try {
    setCreating(true);

    await createHabit(habitData, token);
    toast.success("Habit created successfully!");

    setShowModal(false);
    await fetchHabits();

  } catch (error) {

  if (error.response?.status === 403) {

    toast.error(error.response.data.message);

    setTimeout(() => {
      navigate("/upgrade");
    }, 1500);

    return;
  }

  toast.error(
    error.response?.data?.message ||
    "Something went wrong"
  );
} finally {
    setCreating(false);
  }
};
const handleUpdateHabit = async (habitData) => {
  try {
    setUpdating(true);

    await updateHabit(
      editingHabit._id,
      habitData,
      token
    );
    toast.success("Habit updated successfully!");

    setShowModal(false);
    setEditingHabit(null);

    await fetchHabits();
  } catch (error) {
    console.log(error);
  } finally {
    setUpdating(false);
  }
};
const handleDeleteHabit = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this habit?"
  );

  if (!confirmDelete) return;

  try {
    await deleteHabit(id, token);
    toast.success("Habit deleted successfully!");

    await fetchHabits();
  } catch (error) {
    console.log(error);
  }
};
const handleCompleteHabit = async (id) => {
  try {
    setCompletingHabitId(id);

    await completeHabit(id, token);

    setCompletedHabitIds((previousIds) => [
      ...new Set([...previousIds, id]),
    ]);

    setCelebratingHabitId(id);

    toast.success("Habit completed! +10 XP 🎉");

    await fetchHabits();

    setTimeout(() => {
      setCelebratingHabitId(null);
    }, 1200);
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
        "Something went wrong"
    );
  } finally {
    setCompletingHabitId(null);
  }
};
const handleEditHabit = (habit) => {
  setEditingHabit(habit);
  setShowModal(true);
};
const filteredHabits = habits
  .filter((habit) => {
    const matchesSearch = habit.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      category === "All" ||
      habit.category === category;

    const matchesFrequency =
      frequency === "All" ||
      habit.frequency === frequency;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesFrequency
    );
  })
  .sort((a, b) => {
    if (sortBy === "newest") {
      return (
        new Date(b.createdAt) -
        new Date(a.createdAt)
      );
    }

    return (
      new Date(a.createdAt) -
      new Date(b.createdAt)
    );
  });

  return (
    <DashboardLayout>
      <div>
    <div className="mb-6">
  <h1 className="text-3xl font-bold tracking-tight text-gray-900">
    My Habits
  </h1>

  <p className="mt-2 text-gray-500">
    Manage all your habits here.
  </p>
</div>
<div className="mb-5">
  
        <SearchBar
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
</div>
<div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
<CategoryFilter
  value={category}
  onChange={(e) => setCategory(e.target.value)}
/>
<FrequencyFilter
  value={frequency}
  onChange={(e) => setFrequency(e.target.value)}
/>
<SortFilter
  value={sortBy}
  onChange={(e) => setSortBy(e.target.value)}
/>
</div>

        {loading ? (
          <p>Loading habits...</p>
       ) : filteredHabits.length === 0 ? (
  <EmptyState
    onAddHabit={() => {
      setEditingHabit(null);
      setShowModal(true);
    }}
  />
) : (
          <div className="grid gap-4">
            {filteredHabits.map((habit) => (
            <HabitCard
  key={habit._id}
  habit={habit}
  onComplete={handleCompleteHabit}
  onEdit={handleEditHabit}
  onDelete={handleDeleteHabit}
  isCompleting={completingHabitId === habit._id}
  isCelebrating={celebratingHabitId === habit._id}
  isCompleted={completedHabitIds.includes(habit._id)}
/>
            ))}
          </div>
        )}
      </div>
      <AddHabitButton
  onClick={() => setShowModal(true)}
/>

<AddHabitModal
  isOpen={showModal}
  onClose={() => {
    setShowModal(false);
    setEditingHabit(null);
  }}
>
 <HabitForm
  onSubmit={
    editingHabit
      ? handleUpdateHabit
      : handleCreateHabit
  }
  initialData={editingHabit}
  loading={
    editingHabit
      ? updating
      : creating
  }
/>
</AddHabitModal>
    </DashboardLayout>
  );
};

export default Habits;