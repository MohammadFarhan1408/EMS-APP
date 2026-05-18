import { LeaveRequest } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";

const LEAVE_STORAGE_KEY = "ems_leave_requests";

const sampleLeaves: LeaveRequest[] = [
  {
    id: "l1",
    employeeId: "e1",
    type: "Paid Leave",
    status: "approved",
    startDate: "2024-06-20",
    endDate: "2024-06-22",
    reason: "Family event",
    appliedAt: "2024-05-28",
  },
  {
    id: "l2",
    employeeId: "e3",
    type: "Sick Leave",
    status: "pending",
    startDate: "2024-07-04",
    endDate: "2024-07-05",
    reason: "Medical appointment",
    appliedAt: "2024-06-10",
  },
  {
    id: "l3",
    employeeId: "e2",
    type: "Work From Home",
    status: "approved",
    startDate: "2024-05-24",
    endDate: "2024-05-24",
    reason: "Conference call",
    appliedAt: "2024-05-22",
  },
];

const loadLeaves = async (): Promise<LeaveRequest[]> => {
  const stored = await AsyncStorage.getItem(LEAVE_STORAGE_KEY);
  if (!stored) {
    await AsyncStorage.setItem(LEAVE_STORAGE_KEY, JSON.stringify(sampleLeaves));
    return sampleLeaves;
  }

  try {
    return JSON.parse(stored) as LeaveRequest[];
  } catch {
    await AsyncStorage.setItem(LEAVE_STORAGE_KEY, JSON.stringify(sampleLeaves));
    return sampleLeaves;
  }
};

const saveLeaves = async (requests: LeaveRequest[]) => {
  await AsyncStorage.setItem(LEAVE_STORAGE_KEY, JSON.stringify(requests));
};

const generateId = () => Math.random().toString(36).slice(2, 10);

const getLeaveRequests = async (): Promise<LeaveRequest[]> => {
  return await loadLeaves();
};

const submitLeaveRequest = async (
  payload: Omit<LeaveRequest, "id" | "status" | "appliedAt">,
): Promise<LeaveRequest> => {
  const requests = await loadLeaves();
  const request: LeaveRequest = {
    id: generateId(),
    status: "pending",
    appliedAt: new Date().toISOString().slice(0, 10),
    ...payload,
  };
  const updated = [request, ...requests];
  await saveLeaves(updated);
  return request;
};

const updateLeaveStatus = async (
  id: string,
  status: LeaveRequest["status"],
): Promise<LeaveRequest> => {
  const requests = await loadLeaves();
  const updated = requests.map((request) =>
    request.id === id ? { ...request, status } : request,
  );
  await saveLeaves(updated);
  const updatedRequest = updated.find((request) => request.id === id);
  if (!updatedRequest) throw new Error("Leave request not found.");
  return updatedRequest;
};

const leaveService = {
  getLeaveRequests,
  submitLeaveRequest,
  updateLeaveStatus,
};

export default leaveService;
