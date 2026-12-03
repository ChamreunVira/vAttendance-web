'use client';

import { useMemo, useState } from 'react';
import { CalendarDays, Check, CircleExclamationPoint, Clock3, Eye, Plus, Search, X } from 'lucide-react';
import { DateRangePicker } from '@/components/DateRangePicker';
import { Button } from '@/components/Button';
import { DataTable } from '@/components/DataTable';
import { Field } from '@/components/Field';
import { inputClass } from '@/components/inputClass';
import { Modal } from '@/components/Modal';
import { PageHeader } from '@/components/PageHeader';
import { Pagination } from '@/components/Pagination';
import { StatCard } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { Toast } from '@/components/Toast';
import { employees, employeeById, leaveRequests as mockRequests } from '@/data/mockData';
import type { LeaveRequest } from '@/types';

const pageSize = 7;

export default function LeaveManagementPage() {
  const [requests, setRequests] = useState(mockRequests);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [startDate, setStartDate] = useState('2025-12-01');
  const [endDate, setEndDate] = useState('2026-12-31');
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<'create' | 'detail' | null>(null);
  const [selected, setSelected] = useState<LeaveRequest | null>(null);
  const [employeeId, setEmployeeId] = useState(employees[0].id);
  const [leaveType, setLeaveType] = useState('Annual Leave');
  const [requestStart, setRequestStart] = useState('');
  const [requestEnd, setRequestEnd] = useState('');
  const [reason, setReason] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const filtered = useMemo(
    () =>
      requests.filter((request) => {
        const employee = employeeById(request.employeeId);
        const matchesQuery = `${employee?.fullName ?? ''} ${employee?.employeeCode ?? ''} ${request.type}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const inRange = (!startDate || request.endDate >= startDate) && (!endDate || request.startDate <= endDate);
        return matchesQuery && inRange && (statusFilter === 'All statuses' || request.status === statusFilter);
      }),
    [requests, query, startDate, endDate, statusFilter],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2600);
  };
  const updateStatus = (id: string, status: LeaveRequest['status']) => {
    setRequests((items) => items.map((item) => (item.id === id ? { ...item, status } : item)));
    notify(`Request ${status.toLowerCase()} in this demo.`);
  };
  const createRequest = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!requestStart || !requestEnd || requestEnd < requestStart) return;
    const days = Math.max(
      1,
      Math.round((Date.parse(`${requestEnd}T00:00:00`) - Date.parse(`${requestStart}T00:00:00`)) / 86400000) + 1,
    );
    setRequests((items) => [
      {
        id: `leave-${Date.now()}`,
        employeeId,
        type: leaveType,
        startDate: requestStart,
        endDate: requestEnd,
        days,
        reason: reason.trim(),
        status: 'Pending',
      },
      ...items,
    ]);
    setDialog(null);
    setReason('');
    setRequestStart('');
    setRequestEnd('');
    setPage(1);
    notify('Leave request added in this demo.');
  };
  const rows = visible.map((request) => {
    const employee = employeeById(request.employeeId);
    return [
      <div key="employee" className="flex items-center gap-2.5 whitespace-nowrap">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-700">
          {employee?.avatar ?? '--'}
        </span>
        <span>
          <span className="block font-semibold text-slate-900">{employee?.fullName ?? 'Unknown employee'}</span>
          <span className="block text-[11px] text-slate-500">{employee?.employeeCode}</span>
        </span>
      </div>,
      request.type,
      <span key="dates" className="tabular-nums">
        {request.startDate} – {request.endDate}
      </span>,
      `${request.days} ${request.days === 1 ? 'day' : 'days'}`,
      <StatusBadge key="status" status={request.status} />,
      <div key="actions" className="flex items-center gap-1">
        {request.status === 'Pending' && (
          <>
            <button
              onClick={() => updateStatus(request.id, 'Approved')}
              aria-label={`Approve ${employee?.fullName}'s request`}
              className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700"
            >
              <Check size={16} />
            </button>
            <button
              onClick={() => updateStatus(request.id, 'Rejected')}
              aria-label={`Reject ${employee?.fullName}'s request`}
              className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 hover:bg-rose-50 hover:text-rose-700"
            >
              <X size={16} />
            </button>
          </>
        )}
        <button
          onClick={() => {
            setSelected(request);
            setDialog('detail');
          }}
          aria-label={`View ${employee?.fullName}'s request`}
          className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700"
        >
          <Eye size={16} />
        </button>
      </div>,
    ];
  });

  return (
    <>
      <PageHeader title="Leave Management" description="Review time-off requests and keep the team schedule balanced.">
        <Button onClick={() => setDialog('create')}>
          <Plus size={16} />
          Create Request
        </Button>
      </PageHeader>
      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Pending"
          value={String(requests.filter((item) => item.status === 'Pending').length)}
          trend="Awaiting review"
          tone="amber"
          icon={<Clock3 size={21} />}
        />
        <StatCard
          label="Approved"
          value={String(requests.filter((item) => item.status === 'Approved').length)}
          trend="Requests approved"
          tone="green"
          icon={<Check size={21} />}
        />
        <StatCard
          label="Rejected"
          value={String(requests.filter((item) => item.status === 'Rejected').length)}
          trend="Requests declined"
          tone="red"
          icon={<CircleExclamationPoint size={21} />}
        />
        <StatCard
          label="Total Requests"
          value={String(requests.length)}
          trend="In this demo"
          tone="blue"
          icon={<CalendarDays size={21} />}
        />
      </div>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex min-h-14 items-center justify-between border-b border-slate-100 px-5">
          <h2 className="font-semibold">Leave Requests</h2>
          <span className="text-xs text-slate-500">{filtered.length} requests</span>
        </div>
        <div className="grid grid-cols-1 gap-3 border-b border-slate-100 p-4 lg:grid-cols-[1fr_190px_320px]">
          <label className="relative">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search employee or leave type..."
              aria-label="Search leave requests"
              className={`${inputClass} pl-9`}
            />
          </label>
          <select
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value);
              setPage(1);
            }}
            aria-label="Filter leave status"
            className={inputClass}
          >
            <option>All statuses</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
          <DateRangePicker
            label="Request period"
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={(value) => {
              setStartDate(value);
              setPage(1);
            }}
            onEndDateChange={(value) => {
              setEndDate(value);
              setPage(1);
            }}
          />
        </div>
        <DataTable
          columns={['Employee', 'Leave type', 'Dates', 'Duration', 'Status', 'Actions']}
          rows={rows}
          empty="No leave requests match these filters."
        />
        <Pagination page={page} pages={pages} onPageChange={setPage} />
      </section>
      {dialog === 'create' && (
        <Modal title="Create Leave Request" onClose={() => setDialog(null)}>
          <form onSubmit={createRequest} className="space-y-4">
            <Field label="Employee">
              <select value={employeeId} onChange={(event) => setEmployeeId(event.target.value)} className={inputClass}>
                {employees
                  .filter((employee) => employee.status === 'Active')
                  .map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.fullName}
                    </option>
                  ))}
              </select>
            </Field>
            <Field label="Leave type">
              <select value={leaveType} onChange={(event) => setLeaveType(event.target.value)} className={inputClass}>
                <option>Annual Leave</option>
                <option>Sick Leave</option>
                <option>Personal Leave</option>
                <option>Maternity Leave</option>
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Start date">
                <input
                  required
                  type="date"
                  value={requestStart}
                  onChange={(event) => setRequestStart(event.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="End date">
                <input
                  required
                  type="date"
                  min={requestStart}
                  value={requestEnd}
                  onChange={(event) => setRequestEnd(event.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
            <Field label="Reason">
              <textarea
                required
                rows={3}
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                className={`${inputClass} h-auto py-2`}
              />
            </Field>
            <p className="text-xs text-slate-500">This request is a temporary local demo entry.</p>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setDialog(null)}>
                Cancel
              </Button>
              <Button type="submit">Submit request</Button>
            </div>
          </form>
        </Modal>
      )}
      {dialog === 'detail' && selected && (
        <Modal title="Leave Request Details" onClose={() => setDialog(null)}>
          <div className="space-y-3">
            <Detail label="Employee" value={employeeById(selected.employeeId)?.fullName ?? 'Unknown employee'} />
            <Detail label="Leave type" value={selected.type} />
            <Detail label="Start date" value={selected.startDate} />
            <Detail label="End date" value={selected.endDate} />
            <Detail label="Duration" value={`${selected.days} days`} />
            <Detail label="Reason" value={selected.reason} />
            <div className="flex justify-between gap-4 border-b border-slate-100 pb-3 text-sm">
              <span className="text-slate-500">Status</span>
              <StatusBadge status={selected.status} />
            </div>
          </div>
        </Modal>
      )}
      <Toast message={toast} />
    </>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-100 pb-3 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="max-w-[65%] text-right font-medium">{value}</span>
    </div>
  );
}
