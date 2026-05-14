import { apiClient } from "./apiClient";

export const emergencyService = {
  triggerSOS: async (payload: { location: string; mode: "audio" | "video" | "silent" }) => {
    const { data } = await apiClient.post("/sos/trigger", payload);
    return data.data;
  },
  createIncident: async (payload: FormData) => {
    const { data } = await apiClient.post("/incidents", payload, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    return data.data;
  }
};
