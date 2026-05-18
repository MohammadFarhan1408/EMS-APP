export type UserRole = "admin" | "hr" | "employee";

export type AttendanceStatus = "present" | "absent" | "late";
export type LeaveStatus = "approved" | "pending" | "rejected";

export interface BaseProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  status: "active" | "inactive";
  joiningDate: string;
  address: string;
  emergencyContact: string;
  avatar: string;
}

export interface User extends BaseProfile {
  role: UserRole;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Employee extends BaseProfile {
  salary: number;
  role: UserRole;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  status: AttendanceStatus;
  note: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: "Sick Leave" | "Paid Leave" | "Casual Leave" | "Work From Home";
  status: LeaveStatus;
  startDate: string;
  endDate: string;
  reason: string;
  appliedAt: string;
}
