import { apiClient } from "./apiClient";

export const notificationService = {
  list: async () => {
    const { data } = await apiClient.get("/notifications");
    return data.data;
  },
  create: async (payload: Record<string, unknown>) => {
    const { data } = await apiClient.post("/notifications", payload);
    return data.data;
  }
};
