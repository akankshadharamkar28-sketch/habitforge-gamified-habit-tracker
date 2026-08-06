import api from "../api/axios";

// Get All Habits
export const getHabits = async (token) => {
  const { data } = await api.get("/habits", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};

// Create Habit
export const createHabit = async (habitData, token) => {
  const { data } = await api.post("/habits", habitData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};

// Update Habit
export const updateHabit = async (id, habitData, token) => {
  const { data } = await api.put(`/habits/${id}`, habitData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};

// Delete Habit
export const deleteHabit = async (id, token) => {
  const { data } = await api.delete(`/habits/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};

// Complete Habit
export const completeHabit = async (id, token) => {
  const { data } = await api.patch(
    `/habits/${id}/complete`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return data;
};

// Export Habits CSV
export const exportHabitsCSV = async (token) => {
  const response = await api.get("/habits/export", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    responseType: "blob",
  });

  return response;
};