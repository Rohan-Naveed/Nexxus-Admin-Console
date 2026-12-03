import { apiClient } from "./apiClient";

export function createTrackingExclusionService() {
  return {
    fetchAll() {
      return apiClient.get("/tracking-exclusions");
    },

    create(driverName) {
      return apiClient.post("/tracking-exclusions", { driverName });
    },

    remove(id) {
      return apiClient.delete(`/tracking-exclusions/${id}`);
    },
  };
}
