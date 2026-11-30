export const attendancePeriods = ['7D', '30D', '90D', '1Y'] as const;

export type AttendancePeriod = (typeof attendancePeriods)[number];

interface AttendancePeriodData {
  labels: string[];
  present: number[];
  absent: number[];
  late: number[];
}

export const attendanceChartData: Record<AttendancePeriod, AttendancePeriodData> = {
  '7D': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    present: [43, 46, 44, 48, 45, 31, 28],
    absent: [3, 2, 4, 2, 3, 1, 1],
    late: [2, 1, 2, 1, 3, 1, 0],
  },
  '30D': {
    labels: Array.from({ length: 30 }, (_, index) => `Nov ${index + 1}`),
    present: [
      25, 34, 32, 40, 37, 41, 40, 43, 39, 34, 40, 41, 44, 38, 45, 50, 49, 41, 38, 41, 37, 43, 46, 42, 37, 40, 45,
      41, 44, 42,
    ],
    absent: [2, 4, 3, 3, 2, 4, 6, 4, 3, 5, 4, 4, 5, 3, 2, 3, 4, 2, 3, 5, 4, 3, 4, 4, 3, 4, 5, 4, 5, 3],
    late: [1, 2, 2, 1, 0, 3, 2, 1, 2, 1, 1, 2, 1, 1, 2, 1, 0, 2, 1, 2, 1, 2, 1, 2, 0, 2, 1, 2, 1, 2],
  },
  '90D': {
    labels: ['Sep 1', 'Sep 8', 'Sep 15', 'Sep 22', 'Sep 29', 'Oct 6', 'Oct 13', 'Oct 20', 'Oct 27', 'Nov 3', 'Nov 10', 'Nov 17', 'Nov 24'],
    present: [42, 44, 41, 46, 43, 45, 47, 44, 46, 43, 48, 45, 47],
    absent: [4, 3, 5, 2, 4, 3, 2, 4, 3, 5, 2, 4, 3],
    late: [2, 2, 1, 3, 2, 1, 2, 3, 1, 2, 1, 2, 1],
  },
  '1Y': {
    labels: ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    present: [42, 43, 41, 44, 45, 43, 46, 44, 45, 47, 46, 48],
    absent: [4, 3, 5, 4, 3, 4, 2, 4, 3, 2, 3, 2],
    late: [2, 2, 1, 2, 3, 2, 1, 2, 2, 1, 2, 1],
  },
};
