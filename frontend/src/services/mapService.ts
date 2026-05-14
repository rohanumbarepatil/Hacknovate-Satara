import { apiClient } from "./apiClient";

export const mapService = {
  getSnapshot: async (lat: number, lng: number) => {
    const { data } = await apiClient.get("/maps/snapshot", { params: { lat, lng } });
    return data.data;
  }
};
