import { AttendanceStatus, LeaveStatus } from "@/types";

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
};

export const getAttendanceLabel = (status: AttendanceStatus) => {
  switch (status) {
    case "present":
      return "Present";
    case "absent":
      return "Absent";
    case "late":
      return "Late";
    default:
      return "Unknown";
  }
};

export const getAttendanceColor = (status: AttendanceStatus) => {
  switch (status) {
    case "present":
      return "#22C55E";
    case "absent":
      return "#EF4444";
    case "late":
      return "#F59E0B";
    default:
      return "#94A3B8";
  }
};

export const getLeaveLabel = (status: LeaveStatus) => {
  switch (status) {
    case "approved":
      return "Approved";
    case "pending":
      return "Pending";
    case "rejected":
      return "Rejected";
    default:
      return "Unknown";
  }
};
