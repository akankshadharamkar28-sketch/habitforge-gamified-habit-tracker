import api from "../api/axios";

const getAuthConfig = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const getDashboardData = async (token) => {
  const { data } = await api.get(
    "/dashboard",
    getAuthConfig(token)
  );

  return data;
};

export const getAnalyticsData = async (token) => {
  const { data } = await api.get(
    "/dashboard/analytics",
    getAuthConfig(token)
  );

  return data;
};

export const getHeatmapData = async (token) => {
  const { data } = await api.get(
    "/dashboard/analytics/heatmap",
    getAuthConfig(token)
  );

  return data;
};