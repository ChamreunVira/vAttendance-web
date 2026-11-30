export type EmployeeStatus = "Active" | "On leave" | "Inactive";
export type AttendanceStatus = "Present" | "Late" | "Absent" | "On Leave" | "Half Day" | "Early Leave";
export type RequestStatus = "Pending" | "Approved" | "Rejected";

export interface Department {
  id: string;
  name: string;
  manager: string;
  employeeCount: number;
  status: "Active" | "Inactive";
}

export interface Employee {
  id: string;
  employeeCode: string;
  fullName: string;
  email: string;
  phone: string;
  departmentId: string;
  position: string;
  gender: "Female" | "Male";
  hireDate: string;
  status: EmployeeStatus;
  avatar: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  checkIn: string;
  checkOut: string;
  hours: string;
  lateBy: string;
  status: AttendanceStatus;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: RequestStatus;
}

export interface Shift {
  id: string;
  name: string;
  start: string;
  end: string;
  breakDuration: string;
  gracePeriod: string;
  employees: number;
  days: string;
}

export interface Holiday {
  id: string;
  name: string;
  date: string;
  type: string;
  description: string;
}
