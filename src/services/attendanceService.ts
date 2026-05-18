import { AttendanceRecord } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ATTENDANCE_STORAGE_KEY = "ems_attendance_records";

const sampleRecords: AttendanceRecord[] = [
  {
    id: "a1",
    employeeId: "e1",
    date: "2024-05-14",
    status: "present",
    note: "On time",
  },
  {
    id: "a2",
    employeeId: "e2",
    date: "2024-05-14",
    status: "late",
    note: "Traffic delay",
  },
  {
    id: "a3",
    employeeId: "e3",
    date: "2024-05-14",
    status: "present",
    note: "Remote check-in",
  },
  {
    id: "a4",
    employeeId: "e4",
    date: "2024-05-14",
    status: "absent",
    note: "Medical leave",
  },
];

const loadAttendance = async (): Promise<AttendanceRecord[]> => {
  const stored = await AsyncStorage.getItem(ATTENDANCE_STORAGE_KEY);
  if (!stored) {
    await AsyncStorage.setItem(
      ATTENDANCE_STORAGE_KEY,
      JSON.stringify(sampleRecords),
    );
    return sampleRecords;
  }

  try {
    return JSON.parse(stored) as AttendanceRecord[];
  } catch {
    await AsyncStorage.setItem(
      ATTENDANCE_STORAGE_KEY,
      JSON.stringify(sampleRecords),
    );
    return sampleRecords;
  }
};

const saveAttendance = async (records: AttendanceRecord[]) => {
  await AsyncStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify(records));
};

const generateId = () => Math.random().toString(36).slice(2, 10);

const getAttendanceRecords = async (): Promise<AttendanceRecord[]> => {
  return await loadAttendance();
};

const addAttendanceRecord = async (
  payload: Omit<AttendanceRecord, "id">,
): Promise<AttendanceRecord> => {
  const allRecords = await loadAttendance();
  const record: AttendanceRecord = { id: generateId(), ...payload };
  const updated = [record, ...allRecords];
  await saveAttendance(updated);
  return record;
};

const attendanceService = {
  getAttendanceRecords,
  addAttendanceRecord,
};

export default attendanceService;
