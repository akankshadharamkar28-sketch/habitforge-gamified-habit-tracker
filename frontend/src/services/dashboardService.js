import api from "../api/axios";

export const getDashboardData = async (token) => {
  const { data } = await api.get("/dashboard", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};

export const getAnalyticsData = async (token) => {
  const { data } = await api.get(
    "/dashboard/analytics",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return data;
};