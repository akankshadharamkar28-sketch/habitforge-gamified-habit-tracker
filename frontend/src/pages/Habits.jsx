import { useEffect, useState } from "react";

import DashboardLayout from "../components/layout/DashboardLayout";
import HabitCard from "../components/habits/HabitCard";

import { getHabits, createHabit, updateHabit,  deleteHabit, completeHabit, } from "../services/habitService";
import { useAuth } from "../context/AuthContext";
import AddHabitButton from "../components/habits/AddHabitButton";
import AddHabitModal from "../components/habits/AddHabitModal";
import HabitForm from "../components/habits/HabitForm";
const Habits = () => {
  const { token } = useAuth();

  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
const [creating, setCreating] = useState(false);
const [editingHabit, setEditingHabit] = useState(null);
const [updating, setUpdating] = useState(false);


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

    setShowModal(false);
    await fetchHabits();

  } catch (error) {
    console.log(error);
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

    await fetchHabits();
  } catch (error) {
    console.log(error);
  }
};
const handleCompleteHabit = async (id) => {
  

  try {
    await completeHabit(id, token);


    await fetchHabits();
  } catch (error) {
    console.log(error);
  
};
  try {
    await completeHabit(id, token);

    await fetchHabits();
  } catch (error) {
  alert(error.response?.data?.message);
}
};
const handleEditHabit = (habit) => {
  setEditingHabit(habit);
  setShowModal(true);
};

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-3xl font-bold">
          My Habits
        </h1>

        <p className="text-gray-500 mt-2 mb-6">
          Manage all your habits here.
        </p>

        {loading ? (
          <p>Loading habits...</p>
        ) : habits.length === 0 ? (
          <p>No habits found.</p>
        ) : (
          <div className="grid gap-4">
            {habits.map((habit) => (
             <HabitCard
  key={habit._id}
  habit={habit}
  onComplete={handleCompleteHabit}
 onEdit={(habit) => {
  setEditingHabit(habit);
  setShowModal(true);
}}
  onDelete={handleDeleteHabit}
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