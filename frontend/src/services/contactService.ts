import { apiClient } from "./apiClient";

export const contactService = {
  list: async () => {
    const { data } = await apiClient.get("/contacts");
    return data.data;
  },
  create: async (payload: Record<string, unknown>) => {
    const { data } = await apiClient.post("/contacts", payload);
    return data.data;
  },
  remove: async (id: string) => {
    const { data } = await apiClient.delete(`/contacts/${id}`);
    return data;
  }
};
