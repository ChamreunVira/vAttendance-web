'use client';

import { useMemo, useState } from 'react';
import { CalendarDays, Check, CircleExclamationPoint, ClipboardCheck, Clock3, Eye, Search, X } from 'lucide-react';
import { DatePicker } from '@/components/DatePicker';
import { Button } from '@/components/Button';
import { DataTable } from '@/components/DataTable';
import { inputClass } from '@/components/inputClass';
import { Modal } from '@/components/Modal';
import { PageHeader } from '@/components/PageHeader';
import { Pagination } from '@/components/Pagination';
import { StatCard } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { attendance as mockAttendance, departments, departmentName, employeeById } from '@/data/mockData';
import type { AttendanceRecord } from '@/types';

const pageSize = 8;
const attendanceStatuses = ['Present', 'Late', 'Absent', 'On Leave', 'Half Day', 'Early Leave'];

export default function AttendancePage() {
  const [date, setDate] = useState('2025-12-01');
  const [query, setQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All departments');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<AttendanceRecord | null>(null);
  const filtered = useMemo(
    () =>
      mockAttendance.filter((record) => {
        const employee = employeeById(record.employeeId);
        if (!employee) return false;
        const matchesSearch = `${employee.fullName} ${employee.employeeCode}`
          .toLowerCase()
          .includes(query.toLowerCase());
        return (
          record.date === date &&
          matchesSearch &&
          (departmentFilter === 'All departments' || departmentName(employee.departmentId) === departmentFilter) &&
          (statusFilter === 'All statuses' || record.status === statusFilter)
        );
      }),
    [date, query, departmentFilter, statusFilter],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const counts = attendanceStatuses.map(
    (status) => mockAttendance.filter((record) => record.date === date && record.status === status).length,
  );
  const rows = visible.map((record) => {
    const employee = employeeById(record.employeeId);
    if (!employee) return [];
    return [
      <div key="employee" className="flex items-center gap-2.5 whitespace-nowrap">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-700">
          {employee.avatar}
        </span>
        <span>
          <span className="block font-semibold text-slate-900">{employee.fullName}</span>
          <span className="block text-[11px] text-slate-500">{employee.employeeCode}</span>
        </span>
      </div>,
      departmentName(employee.departmentId),
      <span key="times" className="tabular-nums">
        {record.checkIn} · {record.checkOut}
      </span>,
      <span key="hours" className="tabular-nums">
        {record.hours}
      </span>,
      <StatusBadge key="status" status={record.status} />,
      <button
        key="details"
        onClick={() => setSelected(record)}
        aria-label={`View attendance for ${employee.fullName}`}
        className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700"
      >
        <Eye size={16} />
      </button>,
    ];
  });

  return (
    <>
      <PageHeader title="Attendance" description="Review daily check-ins, working hours, and exceptions.">
        <Button
          variant="secondary"
          onClick={() => {
            setQuery('');
            setDepartmentFilter('All departments');
            setStatusFilter('All statuses');
            setPage(1);
          }}
        >
          Reset filters
        </Button>
      </PageHeader>
      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Present"
          value={String(counts[0])}
          trend="Checked in today"
          tone="green"
          icon={<Check size={21} />}
        />
        <StatCard
          label="Late"
          value={String(counts[1])}
          trend="Review late arrivals"
          tone="amber"
          icon={<Clock3 size={21} />}
        />
        <StatCard
          label="Absent"
          value={String(counts[2])}
          trend="Needs follow-up"
          tone="red"
          icon={<CircleExclamationPoint size={21} />}
        />
        <StatCard
          label="On Leave"
          value={String(counts[3])}
          trend="Approved requests"
          tone="blue"
          icon={<CalendarDays size={21} />}
        />
      </div>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex min-h-14 items-center justify-between border-b border-slate-100 px-5">
          <h2 className="flex items-center gap-2 font-semibold">
            <ClipboardCheck size={18} className="text-blue-600" />
            Daily Attendance
          </h2>
          <span className="text-xs text-slate-500">{filtered.length} records</span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 border-b border-slate-100 p-4 sm:grid-cols-2 xl:grid-cols-4">
          <label className="relative">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search employees..."
              aria-label="Search attendance by employee"
              className={`${inputClass} pl-9`}
            />
          </label>
          <select
            value={departmentFilter}
            onChange={(event) => {
              setDepartmentFilter(event.target.value);
              setPage(1);
            }}
            aria-label="Filter by department"
            className={inputClass}
          >
            <option>All departments</option>
            {departments.map((department) => (
              <option key={department.id}>{department.name}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value);
              setPage(1);
            }}
            aria-label="Filter by attendance status"
            className={inputClass}
          >
            <option>All statuses</option>
            {attendanceStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
          <DatePicker
            label="Attendance date"
            value={date}
            onChange={(value) => {
              setDate(value);
              setPage(1);
            }}
          />
        </div>
        <DataTable
          columns={['Employee', 'Department', 'Check in · out', 'Working hours', 'Status', 'Details']}
          rows={rows}
          empty="No attendance records match these filters."
        />
        <Pagination page={page} pages={pages} onPageChange={setPage} />
      </section>
      {selected && (
        <Modal title="Attendance details" onClose={() => setSelected(null)}>
          <div className="space-y-3">
            <Detail label="Employee" value={employeeById(selected.employeeId)?.fullName ?? 'Unknown employee'} />
            <Detail label="Date" value={selected.date} />
            <Detail label="Check in" value={selected.checkIn} />
            <Detail label="Check out" value={selected.checkOut} />
            <Detail label="Working hours" value={selected.hours} />
            <Detail label="Late duration" value={selected.lateBy} />
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-3 text-sm">
              <span className="text-slate-500">Status</span>
              <StatusBadge status={selected.status} />
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-100 pb-3 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="text-right font-medium tabular-nums">{value}</span>
    </div>
  );
}
