import { apiClient } from "./apiClient";

export const chatbotService = {
  send: async (payload: { sessionId?: string; message: string }) => {
    const { data } = await apiClient.post("/chatbot", payload);
    return data.data;
  }
};
