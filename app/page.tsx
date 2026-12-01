'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Users,
  Check,
  Clock,
  X,
  CalendarDays,
  Download,
  Camera,
  Plane,
  CircleExclamationPoint,
  ScanSquare,
  ChartColumn,
  CalendarCheck,
} from 'lucide-react';
import { RootLayout } from '@/components/RootLayout';
import { AttendanceChart } from '@/components/AttendanceChart';
import { DatePicker } from '@/components/DatePicker';
import { Button } from '@/components/Button';
import { DataTable } from '@/components/DataTable';
import { PageHeader } from '@/components/PageHeader';
import { Panel } from '@/components/Panel';
import { StatCard } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { Toast } from '@/components/Toast';
import { attendancePeriods, type AttendancePeriod } from '@/data/attendanceChartData';
import {
  attendance as initialAttendance,
  employeeById,
  employees,
  leaveRequests as initialLeaves,
  departmentName,
} from '@/data/mockData';
import type { LeaveRequest } from '@/types';
import QR_CODE from '@/public/assets/qr_code.png';
import Image from 'next/image';

const STROKE = 1.8;

export default function HomePage() {
  const [range, setRange] = useState<AttendancePeriod>('30D');
  const [leaves, setLeaves] = useState(initialLeaves);
  const [checkedIn, setCheckedIn] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2600);
  };
  const decideLeave = (id: string, status: LeaveRequest['status']) => {
    setLeaves((current) => current.map((leave) => (leave.id === id ? { ...leave, status } : leave)));
    notify(`Leave request ${status.toLowerCase()}.`);
  };

  return (
    <RootLayout>
      <PageHeader title="Welcome back, Chamreun Vira!" description="Here's what's happening with your team today.">
        <DatePicker label="Dashboard date" defaultValue="2025-12-01" className="w-[165px]" />
      </PageHeader>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Employees"
          value="48"
          trend="↑ 2 this month"
          tone="blue"
          icon={<Users size={22} strokeWidth={STROKE} />}
        />
        <StatCard
          label="Present Today"
          value="44"
          trend="↑ 91.7% attendance"
          tone="green"
          icon={<Check size={23} strokeWidth={3} />}
        />
        <StatCard
          label="Late Arrivals"
          value="2"
          trend="↓ -1 vs last Monday"
          tone="amber"
          icon={<Clock size={23} strokeWidth={STROKE} />}
        />
        <StatCard
          label="Absent Today"
          value="2"
          trend="↓ -1 vs last Monday"
          tone="red"
          icon={<CircleExclamationPoint size={23} strokeWidth={STROKE} />}
        />
      </div>

      <div className="mt-4 grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1.75fr)_minmax(330px,.85fr)]">
        {/* Attendance Overview */}
        <Panel
          title="Attendance Overview"
          icon={<ChartColumn size={20} strokeWidth={STROKE} />}
          className="h-fit"
          contentClassName="w-full"
          action={
            <div className="flex items-center gap-1 rounded-full bg-slate-50 p-1">
              {attendancePeriods.map((period) => (
                <button
                  key={period}
                  onClick={() => setRange(period)}
                  aria-pressed={range === period}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    range === period ? 'bg-blue-100 text-blue-700' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          }
        >
          <AttendanceChart period={range} />
        </Panel>

        {/* Quick Check-In */}
        <Panel
          className="h-full min-w-0 self-start"
          title="Quick Check-In"
          icon={<ScanSquare size={21} strokeWidth={STROKE} />}
        >
          <div className="flex min-h-69 flex-col items-center justify-between px-5 py-5 text-center">
            <div className="relative grid h-31.5 w-31.5 place-items-center rounded-2xl border border-blue-100 bg-slate-50 text-slate-900">
              <span className="absolute left-0 top-0 h-5 w-5 rounded-tl-lg border-l-[3px] border-t-[3px] border-blue-600" />
              <span className="absolute right-0 top-0 h-5 w-5 rounded-tr-lg border-r-[3px] border-t-[3px] border-blue-600" />
              <span className="absolute bottom-0 left-0 h-5 w-5 rounded-bl-lg border-b-[3px] border-l-[3px] border-blue-600" />
              <span className="absolute bottom-0 right-0 h-5 w-5 rounded-br-lg border-b-[3px] border-r-[3px] border-blue-600" />

              <div className="p-3">
                <Image src={QR_CODE} alt="QR Code" width={500} height={500} className="h-full w-full object-contain" />
              </div>
            </div>

            <p className="mt-3 text-sm font-medium text-slate-800">Scan your QR code to check in</p>

            <div className="my-2 flex items-center gap-3 text-xs text-slate-400">
              <span className="h-px w-5 bg-slate-200" />
              OR
              <span className="h-px w-5 bg-slate-200" />
            </div>

            <Button
              className="w-full"
              onClick={() => {
                setCheckedIn(!checkedIn);
                notify(checkedIn ? 'Check-out recorded for this demo.' : 'Check-in recorded for this demo.');
              }}
            >
              {checkedIn ? <Check size={17} strokeWidth={STROKE} /> : <Camera size={17} strokeWidth={STROKE} />}
              {checkedIn ? 'Checked In · Check Out' : 'Open Camera'}
            </Button>
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(350px,.95fr)]">
        <Panel
          title="Today's Attendance"
          icon={<CalendarDays size={19} strokeWidth={STROKE} />}
          action={
            <Link href="/attendance" className="text-xs font-medium text-blue-600 hover:text-blue-800">
              View all →
            </Link>
          }
        >
          <DataTable
            columns={['#', 'Employee', 'Department', 'Check In', 'Check Out', 'Status']}
            rows={initialAttendance.slice(0, 5).map((record, index) => {
              const employee = employeeById(record.employeeId)!;
              return [
                <span key="number" className="tabular-nums">
                  {index + 1}
                </span>,
                <span key="employee" className="flex items-center gap-2.5 whitespace-nowrap">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-700">
                    {employee.avatar}
                  </span>
                  <span className="font-medium text-slate-900">{employee.fullName}</span>
                </span>,
                departmentName(employee.departmentId),
                <span key="check-in" className="tabular-nums">
                  {record.checkIn}
                </span>,
                <span key="check-out" className="tabular-nums">
                  {record.checkOut}
                </span>,
                <StatusBadge key="status" status={record.status} />,
              ];
            })}
          />
        </Panel>
        <Panel
          title="Leave Requests"
          icon={<Plane size={19} strokeWidth={STROKE} />}
          action={
            <Link href="/leaves" className="text-xs font-medium text-blue-600 hover:text-blue-800">
              View all →
            </Link>
          }
        >
          <div className="divide-y divide-slate-100">
            {leaves.slice(0, 3).map((leave) => {
              const person = employeeById(leave.employeeId)!;
              return (
                <div key={leave.id} className="flex items-center gap-3 px-4 py-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-rose-50 text-[10px] font-bold text-rose-700">
                    {person.avatar}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-slate-900">{person.fullName}</p>
                    <p className="mt-0.5 truncate text-[11px] text-slate-500">
                      {leave.type} · {leave.startDate.slice(5)} – {leave.endDate.slice(5)}
                    </p>
                  </div>
                  <StatusBadge status={leave.status} />
                  {leave.status === 'Pending' && (
                    <div className="flex gap-1">
                      <button
                        aria-label={`Approve leave for ${person.fullName}`}
                        onClick={() => decideLeave(leave.id, 'Approved')}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-700 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                      >
                        <Check size={16} strokeWidth={STROKE} />
                      </button>
                      <button
                        aria-label={`Reject leave for ${person.fullName}`}
                        onClick={() => decideLeave(leave.id, 'Rejected')}
                        className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <X size={16} strokeWidth={STROKE} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
      <Panel
        className="mt-4"
        title="Attendance Reports"
        icon={<CalendarCheck size={19} strokeWidth={STROKE} />}
        action={
          <div className="flex flex-wrap gap-2">
            <select
              aria-label="Report period"
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700"
            >
              <option>This Month</option>
              <option>Last Month</option>
              <option>This Year</option>
            </select>
            <select
              aria-label="Report department"
              className="hidden h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 sm:block"
            >
              <option>All Departments</option>
              {[...new Set(employees.map((e) => departmentName(e.departmentId)))].map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <Button className="h-9 text-xs" onClick={() => notify('Sample report export is ready.')}>
              <Download size={15} strokeWidth={STROKE} />
              Export Report
            </Button>
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-2.5 p-4 sm:grid-cols-2 xl:grid-cols-4">
          <ReportMetric
            label="Attendance Rate"
            value="96.3%"
            change="↑ +0.5%"
            tone="blue"
            Icon={CalendarDays}
            color="#3b82f6"
          />
          <ReportMetric label="Late Rate" value="1.8%" change="↓ -0.2%" tone="green" Icon={Clock} color="#34d399" />
          <ReportMetric
            label="Absent Rate"
            value="1.9%"
            change="↓ -0.3%"
            tone="red"
            Icon={CircleExclamationPoint}
            color="#fb7185"
          />
          <ReportMetric label="Overtime" value="2.1h" change="↑ +0.4h" tone="violet" Icon={Clock} color="#8b5cf6" />
        </div>
      </Panel>
      <Toast message={toast} />
    </RootLayout>
  );
}

function ReportMetric({
  label,
  value,
  change,
  tone,
  Icon: LucideIcon,
  color,
}: {
  label: string;
  value: string;
  change: string;
  tone: 'blue' | 'green' | 'red' | 'violet';
  Icon: React.FC<{ size?: number; strokeWidth?: number }>;
  color: string;
}) {
  const backgrounds = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-emerald-100 text-emerald-600',
    red: 'bg-rose-100 text-rose-600',
    violet: 'bg-violet-100 text-violet-600',
  };
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${backgrounds[tone]}`}>
        <LucideIcon size={20} strokeWidth={STROKE} />
      </span>
      <div className="min-w-[94px]">
        <p className="tabular-nums text-xl font-bold leading-6">{value}</p>
        <p className="text-[11px] text-slate-500">{label}</p>
        <p className="mt-1 text-[10px] font-semibold text-emerald-600">{change}</p>
      </div>
      <div className="ml-auto w-[85px] self-end">
        <svg className="h-9 w-full" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
          <polyline
            points="0,30 12,24 24,27 37,14 50,18 62,9 75,20 87,12 100,6"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
