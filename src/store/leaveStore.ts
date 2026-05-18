import leaveService from "@/services/leaveService";
import { LeaveRequest } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface LeaveState {
  requests: LeaveRequest[];
  loading: boolean;
  error: string | null;
  refreshLeaves: () => Promise<void>;
  submitLeave: (
    payload: Omit<LeaveRequest, "id" | "status" | "appliedAt">,
  ) => Promise<LeaveRequest>;
  updateLeaveStatus: (
    id: string,
    status: LeaveRequest["status"],
  ) => Promise<LeaveRequest>;
}

export const useLeaveStore = create<LeaveState>()(
  persist(
    (set) => ({
      requests: [],
      loading: false,
      error: null,
      refreshLeaves: async () => {
        set({ loading: true, error: null });
        try {
          const requests = await leaveService.getLeaveRequests();
          set({ requests, loading: false });
        } catch {
          set({ error: "Unable to load leave requests.", loading: false });
        }
      },
      submitLeave: async (payload) => {
        set({ loading: true, error: null });
        try {
          const request = await leaveService.submitLeaveRequest(payload);
          set((state) => ({
            requests: [request, ...state.requests],
            loading: false,
          }));
          return request;
        } catch {
          set({ error: "Unable to submit leave request.", loading: false });
          throw new Error("Unable to submit leave request.");
        }
      },
      updateLeaveStatus: async (id, status) => {
        set({ loading: true, error: null });
        try {
          const request = await leaveService.updateLeaveStatus(id, status);
          set((state) => ({
            requests: state.requests.map((item) =>
              item.id === id ? request : item,
            ),
            loading: false,
          }));
          return request;
        } catch {
          set({ error: "Unable to update leave request.", loading: false });
          throw new Error("Unable to update leave request.");
        }
      },
    }),
    {
      name: "ems_leaves",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ requests: state.requests }),
    },
  ),
);
