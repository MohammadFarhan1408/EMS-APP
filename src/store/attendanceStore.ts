import attendanceService from "@/services/attendanceService";
import { AttendanceRecord } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AttendanceState {
  records: AttendanceRecord[];
  loading: boolean;
  error: string | null;
  refreshAttendance: () => Promise<void>;
  addAttendance: (
    payload: Omit<AttendanceRecord, "id">,
  ) => Promise<AttendanceRecord>;
}

export const useAttendanceStore = create<AttendanceState>()(
  persist(
    (set) => ({
      records: [],
      loading: false,
      error: null,
      refreshAttendance: async () => {
        set({ loading: true, error: null });
        try {
          const records = await attendanceService.getAttendanceRecords();
          set({ records, loading: false });
        } catch {
          set({ error: "Unable to load attendance.", loading: false });
        }
      },
      addAttendance: async (payload) => {
        set({ loading: true, error: null });
        try {
          const record = await attendanceService.addAttendanceRecord(payload);
          set((state) => ({
            records: [record, ...state.records],
            loading: false,
          }));
          return record;
        } catch {
          set({ error: "Unable to save attendance.", loading: false });
          throw new Error("Unable to save attendance.");
        }
      },
    }),
    {
      name: "ems_attendance",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ records: state.records }),
    },
  ),
);
