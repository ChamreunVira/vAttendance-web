import type { AttendanceRecord, Department, Employee, Holiday, LeaveRequest, Shift } from "@/types";

export const departments: Department[] = [
  { id: "eng", name: "Engineering", manager: "Sokha Dara", employeeCount: 14, status: "Active" },
  { id: "mkt", name: "Marketing", manager: "Mony Rith", employeeCount: 8, status: "Active" },
  { id: "des", name: "Design", manager: "Chan Savy", employeeCount: 6, status: "Active" },
  { id: "sales", name: "Sales", manager: "Sothea Kim", employeeCount: 9, status: "Active" },
  { id: "hr", name: "Human Resources", manager: "Dara Pich", employeeCount: 5, status: "Active" },
  { id: "ops", name: "Operations", manager: "Vanna Chea", employeeCount: 6, status: "Active" },
];

export const employees: Employee[] = [
  { id: "e01", employeeCode: "ATX-001", fullName: "Sokha Dara", email: "sokha.dara@attendix.co", phone: "+855 12 345 678", departmentId: "eng", position: "Engineering Lead", gender: "Male", hireDate: "2021-03-15", status: "Active", avatar: "SD" },
  { id: "e02", employeeCode: "ATX-002", fullName: "Mony Rith", email: "mony.rith@attendix.co", phone: "+855 17 234 567", departmentId: "mkt", position: "Marketing Manager", gender: "Female", hireDate: "2022-01-10", status: "Active", avatar: "MR" },
  { id: "e03", employeeCode: "ATX-003", fullName: "Chan Savy", email: "chan.savy@attendix.co", phone: "+855 96 321 456", departmentId: "des", position: "Product Designer", gender: "Female", hireDate: "2022-06-20", status: "Active", avatar: "CS" },
  { id: "e04", employeeCode: "ATX-004", fullName: "Sothea Kim", email: "sothea.kim@attendix.co", phone: "+855 11 456 789", departmentId: "sales", position: "Sales Executive", gender: "Male", hireDate: "2023-02-06", status: "On leave", avatar: "SK" },
  { id: "e05", employeeCode: "ATX-005", fullName: "Dara Pich", email: "dara.pich@attendix.co", phone: "+855 15 987 654", departmentId: "hr", position: "HR Specialist", gender: "Female", hireDate: "2021-11-01", status: "Active", avatar: "DP" },
  { id: "e06", employeeCode: "ATX-006", fullName: "Vanna Chea", email: "vanna.chea@attendix.co", phone: "+855 10 654 321", departmentId: "ops", position: "Operations Lead", gender: "Male", hireDate: "2020-08-17", status: "Active", avatar: "VC" },
  { id: "e07", employeeCode: "ATX-007", fullName: "Bopha Nary", email: "bopha.nary@attendix.co", phone: "+855 88 234 111", departmentId: "eng", position: "Frontend Developer", gender: "Female", hireDate: "2023-04-03", status: "Active", avatar: "BN" },
  { id: "e08", employeeCode: "ATX-008", fullName: "Vicheka Lim", email: "vicheka.lim@attendix.co", phone: "+855 93 444 220", departmentId: "eng", position: "Backend Developer", gender: "Male", hireDate: "2023-07-17", status: "Active", avatar: "VL" },
  { id: "e09", employeeCode: "ATX-009", fullName: "Sreymom Chhay", email: "sreymom.chhay@attendix.co", phone: "+855 98 012 345", departmentId: "mkt", position: "Content Strategist", gender: "Female", hireDate: "2024-01-08", status: "Active", avatar: "SC" },
  { id: "e10", employeeCode: "ATX-010", fullName: "Pisey Heng", email: "pisey.heng@attendix.co", phone: "+855 16 222 987", departmentId: "sales", position: "Account Executive", gender: "Female", hireDate: "2024-03-11", status: "Active", avatar: "PH" },
  { id: "e11", employeeCode: "ATX-011", fullName: "Kosal Ouk", email: "kosal.ouk@attendix.co", phone: "+855 69 333 211", departmentId: "ops", position: "Office Coordinator", gender: "Male", hireDate: "2024-05-20", status: "Active", avatar: "KO" },
  { id: "e12", employeeCode: "ATX-012", fullName: "Nita Sok", email: "nita.sok@attendix.co", phone: "+855 92 888 100", departmentId: "des", position: "Visual Designer", gender: "Female", hireDate: "2024-07-01", status: "Inactive", avatar: "NS" },
];

export const attendance: AttendanceRecord[] = [
  { id: "a01", employeeId: "e01", date: "2025-12-01", checkIn: "08:00 AM", checkOut: "05:04 PM", hours: "8h 04m", lateBy: "—", status: "Present" },
  { id: "a02", employeeId: "e02", date: "2025-12-01", checkIn: "08:05 AM", checkOut: "05:10 PM", hours: "8h 05m", lateBy: "—", status: "Present" },
  { id: "a03", employeeId: "e03", date: "2025-12-01", checkIn: "08:12 AM", checkOut: "05:02 PM", hours: "7h 50m", lateBy: "12 min", status: "Late" },
  { id: "a04", employeeId: "e04", date: "2025-12-01", checkIn: "—", checkOut: "—", hours: "—", lateBy: "—", status: "Absent" },
  { id: "a05", employeeId: "e05", date: "2025-12-01", checkIn: "08:00 AM", checkOut: "05:00 PM", hours: "8h 00m", lateBy: "—", status: "Present" },
  { id: "a06", employeeId: "e06", date: "2025-12-01", checkIn: "07:55 AM", checkOut: "05:01 PM", hours: "8h 06m", lateBy: "—", status: "Present" },
  { id: "a07", employeeId: "e07", date: "2025-12-01", checkIn: "08:18 AM", checkOut: "05:15 PM", hours: "7h 57m", lateBy: "18 min", status: "Late" },
  { id: "a08", employeeId: "e08", date: "2025-12-01", checkIn: "08:03 AM", checkOut: "05:08 PM", hours: "8h 05m", lateBy: "—", status: "Present" },
  { id: "a09", employeeId: "e09", date: "2025-12-01", checkIn: "—", checkOut: "—", hours: "—", lateBy: "—", status: "On Leave" },
  { id: "a10", employeeId: "e10", date: "2025-12-01", checkIn: "08:10 AM", checkOut: "05:00 PM", hours: "7h 50m", lateBy: "10 min", status: "Late" },
];

export const leaveRequests: LeaveRequest[] = [
  { id: "l01", employeeId: "e01", type: "Annual Leave", startDate: "2025-12-03", endDate: "2025-12-05", days: 3, reason: "Family visit outside Phnom Penh.", status: "Pending" },
  { id: "l02", employeeId: "e02", type: "Sick Leave", startDate: "2025-12-02", endDate: "2025-12-02", days: 1, reason: "Medical appointment.", status: "Approved" },
  { id: "l03", employeeId: "e03", type: "Personal Leave", startDate: "2025-12-10", endDate: "2025-12-10", days: 1, reason: "Personal matters.", status: "Rejected" },
  { id: "l04", employeeId: "e07", type: "Annual Leave", startDate: "2025-12-18", endDate: "2025-12-19", days: 2, reason: "Travel plans.", status: "Pending" },
  { id: "l05", employeeId: "e05", type: "Maternity Leave", startDate: "2026-01-05", endDate: "2026-02-02", days: 20, reason: "Planned family leave.", status: "Approved" },
];

export const shifts: Shift[] = [
  { id: "s01", name: "Standard Office", start: "08:00 AM", end: "05:00 PM", breakDuration: "1 hour", gracePeriod: "15 min", employees: 38, days: "Mon – Fri" },
  { id: "s02", name: "Early Shift", start: "07:00 AM", end: "04:00 PM", breakDuration: "1 hour", gracePeriod: "10 min", employees: 6, days: "Mon – Fri" },
  { id: "s03", name: "Customer Support", start: "09:00 AM", end: "06:00 PM", breakDuration: "1 hour", gracePeriod: "15 min", employees: 4, days: "Mon – Sat" },
];

export const holidays: Holiday[] = [
  { id: "h01", name: "International New Year", date: "2026-01-01", type: "Public holiday", description: "New Year celebration" },
  { id: "h02", name: "Victory over Genocide Day", date: "2026-01-07", type: "Public holiday", description: "National remembrance day" },
  { id: "h03", name: "Khmer New Year", date: "2026-04-14", type: "Public holiday", description: "Three-day Cambodian New Year celebration" },
  { id: "h04", name: "Labour Day", date: "2026-05-01", type: "Public holiday", description: "International Workers' Day" },
  { id: "h05", name: "Company Retreat", date: "2026-06-12", type: "Company event", description: "Annual team day" },
  { id: "h06", name: "Pchum Ben", date: "2026-09-21", type: "Public holiday", description: "Ancestors' Day" },
];

export const departmentName = (departmentId: string) => departments.find((item) => item.id === departmentId)?.name ?? "Unassigned";
export const employeeById = (employeeId: string) => employees.find((item) => item.id === employeeId);
