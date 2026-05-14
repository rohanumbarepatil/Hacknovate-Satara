import { apiClient } from "./apiClient";

export const userService = {
  list: async () => {
    const { data } = await apiClient.get("/users");
    return data.data;
  },
  update: async (id: string, payload: Record<string, unknown>) => {
    const { data } = await apiClient.patch(`/users/${id}`, payload);
    return data.data;
  }
};
