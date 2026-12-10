'use client';

import { useMemo, useState } from 'react';
import { CalendarDays, CalendarRange, Check, Clock3, Pencil, Plus, Search, Users } from 'lucide-react';
import { TimePicker } from '@/components/TimePicker';
import { Button } from '@/components/Button';
import { DataTable } from '@/components/DataTable';
import { Field } from '@/components/Field';
import { inputClass } from '@/components/inputClass';
import { Modal } from '@/components/Modal';
import { PageHeader } from '@/components/PageHeader';
import { Pagination } from '@/components/Pagination';
import { Panel } from '@/components/Panel';
import { StatCard } from '@/components/StatCard';
import { Toast } from '@/components/Toast';
import { departments, shifts as mockShifts } from '@/data/mockData';
import type { Shift } from '@/types';

type ShiftRow = Shift & { active: boolean };
const pageSize = 7;
const toTimeInput = (value: string) => {
  const [time, meridiem] = value.split(' ');
  const [hoursText, minutes] = time.split(':');
  let hours = Number(hoursText);
  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return `${String(hours).padStart(2, '0')}:${minutes}`;
};
const toDisplayTime = (value: string) => {
  const [hourText, minute] = value.split(':');
  const hour = Number(hourText);
  return `${hour % 12 || 12}:${minute} ${hour >= 12 ? 'PM' : 'AM'}`;
};

export default function SchedulesPage() {
  const [shifts, setShifts] = useState<ShiftRow[]>(mockShifts.map((shift) => ({ ...shift, active: true })));
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<'create' | 'edit' | null>(null);
  const [selected, setSelected] = useState<ShiftRow | null>(null);
  const [name, setName] = useState('');
  const [start, setStart] = useState('08:00');
  const [end, setEnd] = useState('17:00');
  const [breakDuration, setBreakDuration] = useState('1 hour');
  const [gracePeriod, setGracePeriod] = useState('15 min');
  const [days, setDays] = useState('Mon – Fri');
  const [assignedShift, setAssignedShift] = useState(mockShifts[0].id);
  const [assignedDepartment, setAssignedDepartment] = useState(departments[0].id);
  const [toast, setToast] = useState<string | null>(null);
  const filtered = useMemo(
    () => shifts.filter((shift) => `${shift.name} ${shift.days}`.toLowerCase().includes(query.toLowerCase())),
    [shifts, query],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2600);
  };
  const openCreate = () => {
    setSelected(null);
    setName('');
    setStart('08:00');
    setEnd('17:00');
    setBreakDuration('1 hour');
    setGracePeriod('15 min');
    setDays('Mon – Fri');
    setDialog('create');
  };
  const openEdit = (shift: ShiftRow) => {
    setSelected(shift);
    setName(shift.name);
    setStart(toTimeInput(shift.start));
    setEnd(toTimeInput(shift.end));
    setBreakDuration(shift.breakDuration);
    setGracePeriod(shift.gracePeriod);
    setDays(shift.days);
    setDialog('edit');
  };
  const saveShift = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selected)
      setShifts((items) =>
        items.map((item) =>
          item.id === selected.id
            ? {
                ...item,
                name: name.trim(),
                start: toDisplayTime(start),
                end: toDisplayTime(end),
                breakDuration,
                gracePeriod,
                days,
              }
            : item,
        ),
      );
    else
      setShifts((items) => [
        ...items,
        {
          id: `shift-${Date.now()}`,
          name: name.trim(),
          start: toDisplayTime(start),
          end: toDisplayTime(end),
          breakDuration,
          gracePeriod,
          days,
          employees: 0,
          active: true,
        },
      ]);
    setDialog(null);
    notify(`Shift ${selected ? 'updated' : 'created'} in this demo.`);
  };
  const assignTeam = () => {
    const department = departments.find((item) => item.id === assignedDepartment)?.name ?? 'Team';
    const shift = shifts.find((item) => item.id === assignedShift);
    if (shift)
      setShifts((items) =>
        items.map((item) =>
          item.id === shift.id
            ? {
                ...item,
                employees:
                  item.employees + (departments.find((dept) => dept.id === assignedDepartment)?.employeeCount ?? 0),
              }
            : item,
        ),
      );
    notify(`${department} assigned to ${shift?.name} for this demo.`);
  };
  const rows = visible.map((shift) => [
    <span key="shift" className="font-semibold text-slate-900">
      {shift.name}
    </span>,
    shift.days,
    <span key="hours" className="tabular-nums">
      {shift.start} – {shift.end}
    </span>,
    shift.breakDuration,
    `${shift.employees} employees`,
    <div key="actions" className="flex items-center gap-1">
      <button
        onClick={() => openEdit(shift)}
        aria-label={`Edit ${shift.name}`}
        className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700"
      >
        <Pencil size={15} />
      </button>
      <button
        onClick={() => {
          setShifts((items) => items.map((item) => (item.id === shift.id ? { ...item, active: !item.active } : item)));
          notify(`${shift.name} ${shift.active ? 'paused' : 'activated'} in this demo.`);
        }}
        className="rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
      >
        {shift.active ? 'Pause' : 'Activate'}
      </button>
    </div>,
  ]);

  return (
    <>
      <PageHeader title="Schedule & Shifts" description="Set working hours and assign teams to a shift.">
        <Button onClick={openCreate}>
          <Plus size={16} />
          Create Shift
        </Button>
      </PageHeader>
      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active Shifts"
          value={String(shifts.filter((item) => item.active).length)}
          trend="Across the week"
          tone="blue"
          icon={<CalendarRange size={21} />}
        />
        <StatCard
          label="Assigned"
          value={String(shifts.reduce((total, item) => total + item.employees, 0))}
          trend="Team members"
          tone="green"
          icon={<Users size={21} />}
        />
        <StatCard
          label="Working Days"
          value="5 days"
          trend="Standard week"
          tone="violet"
          icon={<CalendarDays size={21} />}
        />
        <StatCard label="Grace Period" value="15 min" trend="Default policy" tone="amber" icon={<Clock3 size={21} />} />
      </div>
      <Panel className="mb-4" title="Schedule Assignment" icon={<CalendarRange size={19} />}>
        <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <Field label="Shift">
            <select
              className={inputClass}
              value={assignedShift}
              onChange={(event) => setAssignedShift(event.target.value)}
            >
              {shifts.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Assign department">
            <select
              className={inputClass}
              value={assignedDepartment}
              onChange={(event) => setAssignedDepartment(event.target.value)}
            >
              {departments.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>
          <Button onClick={assignTeam}>
            <Check size={16} />
            Assign Team
          </Button>
        </div>
      </Panel>
      <section className="overflow-hidden rounded-md border border-slate-200 bg-white">
        <div className="flex min-h-14 items-center justify-between border-b border-slate-100 px-5">
          <h2 className="font-semibold">Shift Directory</h2>
          <span className="text-xs text-slate-500">{filtered.length} shifts</span>
        </div>
        <div className="border-b border-slate-100 p-4">
          <label className="relative block max-w-md">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search shifts..."
              aria-label="Search shifts"
              className={`${inputClass} pl-9`}
            />
          </label>
        </div>
        <DataTable
          columns={['Shift', 'Working days', 'Hours', 'Break', 'Assigned', 'Actions']}
          rows={rows}
          empty="No shifts match your search."
        />
        <Pagination page={page} pages={pages} onPageChange={setPage} />
      </section>
      {(dialog === 'create' || dialog === 'edit') && (
        <Modal title={`${dialog === 'edit' ? 'Edit' : 'Create'} Shift`} onClose={() => setDialog(null)}>
          <form onSubmit={saveShift} className="space-y-4">
            <Field label="Shift name">
              <input required value={name} onChange={(event) => setName(event.target.value)} className={inputClass} />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <TimePicker label="Start time" value={start} onChange={setStart} />
              <TimePicker label="End time" value={end} onChange={setEnd} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Break duration">
                <select
                  value={breakDuration}
                  onChange={(event) => setBreakDuration(event.target.value)}
                  className={inputClass}
                >
                  <option>30 min</option>
                  <option>45 min</option>
                  <option>1 hour</option>
                  <option>1.5 hours</option>
                </select>
              </Field>
              <Field label="Grace period">
                <select
                  value={gracePeriod}
                  onChange={(event) => setGracePeriod(event.target.value)}
                  className={inputClass}
                >
                  <option>5 min</option>
                  <option>10 min</option>
                  <option>15 min</option>
                  <option>30 min</option>
                </select>
              </Field>
            </div>
            <Field label="Working days">
              <select value={days} onChange={(event) => setDays(event.target.value)} className={inputClass}>
                <option>Mon – Fri</option>
                <option>Mon – Sat</option>
                <option>Sun – Thu</option>
                <option>Flexible</option>
              </select>
            </Field>
            <p className="text-xs text-slate-500">Shift changes are temporary and reset when this page refreshes.</p>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setDialog(null)}>
                Cancel
              </Button>
              <Button type="submit">{dialog === 'edit' ? 'Save changes' : 'Create shift'}</Button>
            </div>
          </form>
        </Modal>
      )}
      <Toast message={toast} />
    </>
  );
}
