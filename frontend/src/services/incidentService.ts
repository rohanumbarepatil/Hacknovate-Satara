import { apiClient } from "./apiClient";

export const incidentService = {
  list: async () => {
    const { data } = await apiClient.get("/incidents");
    return data.data;
  },
  create: async (payload: Record<string, unknown>) => {
    const { data } = await apiClient.post("/incidents", payload);
    return data.data;
  }
};
