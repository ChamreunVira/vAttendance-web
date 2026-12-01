'use client';

import { useMemo, useState } from 'react';
import { BriefcaseBusiness, CalendarDays, CalendarHeart, Clock3, Pencil, Plus, Search } from 'lucide-react';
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
import { holidays as mockHolidays } from '@/data/mockData';
import type { Holiday } from '@/types';

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const pageSize = 7;

export default function HolidaysPage() {
  const [holidays, setHolidays] = useState(mockHolidays);
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('2026');
  const [typeFilter, setTypeFilter] = useState('All types');
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<'create' | 'edit' | null>(null);
  const [selected, setSelected] = useState<Holiday | null>(null);
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [type, setType] = useState('Public holiday');
  const [description, setDescription] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const filtered = useMemo(
    () =>
      holidays.filter((holiday) => {
        const matchesQuery = `${holiday.name} ${holiday.description}`.toLowerCase().includes(query.toLowerCase());
        return (
          matchesQuery && holiday.date.startsWith(year) && (typeFilter === 'All types' || holiday.type === typeFilter)
        );
      }),
    [holidays, query, year, typeFilter],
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
    setDate(`${year}-01-01`);
    setType('Public holiday');
    setDescription('');
    setDialog('create');
  };
  const openEdit = (holiday: Holiday) => {
    setSelected(holiday);
    setName(holiday.name);
    setDate(holiday.date);
    setType(holiday.type);
    setDescription(holiday.description);
    setDialog('edit');
  };
  const saveHoliday = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Holiday = {
      id: selected?.id ?? `holiday-${Date.now()}`,
      name: name.trim(),
      date,
      type,
      description: description.trim(),
    };
    setHolidays((items) =>
      selected ? items.map((item) => (item.id === selected.id ? next : item)) : [...items, next],
    );
    setDialog(null);
    notify(`Holiday ${selected ? 'updated' : 'added'} in this demo.`);
  };
  const rows = visible.map((holiday) => [
    <span key="name" className="font-semibold text-slate-900">
      {holiday.name}
    </span>,
    <span key="date" className="tabular-nums">
      {holiday.date}
    </span>,
    holiday.type,
    <span key="description" className="max-w-xs truncate text-slate-600">
      {holiday.description}
    </span>,
    <button
      key="edit"
      onClick={() => openEdit(holiday)}
      aria-label={`Edit ${holiday.name}`}
      className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700"
    >
      <Pencil size={15} />
    </button>,
  ]);
  const yearHolidays = holidays.filter((holiday) => holiday.date.startsWith(year));

  return (
    <>
      <PageHeader title="Holidays" description="Plan public holidays and company days in one calendar.">
        <Button onClick={openCreate}>
          <Plus size={16} />
          Add Holiday
        </Button>
      </PageHeader>
      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="This Year"
          value={String(yearHolidays.length)}
          trend="Scheduled holidays"
          tone="blue"
          icon={<CalendarDays size={21} />}
        />
        <StatCard
          label="Upcoming"
          value={String(yearHolidays.filter((holiday) => holiday.date >= '2026-01-01').length)}
          trend="On the calendar"
          tone="amber"
          icon={<Clock3 size={21} />}
        />
        <StatCard
          label="Company Days"
          value={String(yearHolidays.filter((holiday) => holiday.type === 'Company event').length)}
          trend="Team events"
          tone="violet"
          icon={<BriefcaseBusiness size={21} />}
        />
        <StatCard label="Next Holiday" value="Jan 1" trend="New Year" tone="green" icon={<CalendarHeart size={21} />} />
      </div>
      <Panel
        className="mb-4"
        title={`Holiday Calendar · ${year}`}
        icon={<CalendarDays size={19} />}
        action={
          <select
            value={year}
            onChange={(event) => {
              setYear(event.target.value);
              setPage(1);
            }}
            aria-label="Calendar year"
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm"
          >
            <option>2026</option>
            <option>2025</option>
            <option>2027</option>
          </select>
        }
      >
        <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-4 lg:grid-cols-6">
          {monthNames.map((month, index) => {
            const monthHolidays = yearHolidays.filter((holiday) => Number(holiday.date.slice(5, 7)) === index + 1);
            return (
              <div
                key={month}
                className={`min-h-23 rounded-xl border p-3 ${monthHolidays.length ? 'border-rose-200 bg-rose-50/50' : 'border-slate-200'}`}
              >
                <p className="text-xs font-semibold text-slate-700">{month}</p>
                {monthHolidays.map((holiday) => (
                  <p
                    key={holiday.id}
                    className="mt-2 truncate text-[10px] font-medium text-rose-500"
                    title={holiday.name}
                  >
                    {holiday.date.slice(8)} · {holiday.name}
                  </p>
                ))}
              </div>
            );
          })}
        </div>
      </Panel>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex min-h-14 items-center justify-between border-b border-slate-100 px-5">
          <h2 className="font-semibold">Holiday List</h2>
          <span className="text-xs text-slate-500">{filtered.length} holidays</span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 border-b border-slate-100 p-4 sm:grid-cols-[1fr_190px]">
          <label className="relative">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search holidays..."
              aria-label="Search holidays"
              className={`${inputClass} pl-9`}
            />
          </label>
          <select
            value={typeFilter}
            onChange={(event) => {
              setTypeFilter(event.target.value);
              setPage(1);
            }}
            aria-label="Filter holiday type"
            className={inputClass}
          >
            <option>All types</option>
            <option>Public holiday</option>
            <option>Company event</option>
          </select>
        </div>
        <DataTable
          columns={['Holiday', 'Date', 'Type', 'Description', 'Actions']}
          rows={rows}
          empty="No holidays match these filters."
        />
        <Pagination page={page} pages={pages} onPageChange={setPage} />
      </section>
      {(dialog === 'create' || dialog === 'edit') && (
        <Modal title={`${dialog === 'edit' ? 'Edit' : 'Add'} Holiday`} onClose={() => setDialog(null)}>
          <form onSubmit={saveHoliday} className="space-y-4">
            <Field label="Holiday name">
              <input required value={name} onChange={(event) => setName(event.target.value)} className={inputClass} />
            </Field>
            <Field label="Date">
              <input
                required
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Holiday type">
              <select value={type} onChange={(event) => setType(event.target.value)} className={inputClass}>
                <option>Public holiday</option>
                <option>Company event</option>
              </select>
            </Field>
            <Field label="Description">
              <textarea
                rows={3}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className={`${inputClass} h-auto py-2`}
              />
            </Field>
            <p className="text-xs text-slate-500">Changes are temporary and reset when this page refreshes.</p>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setDialog(null)}>
                Cancel
              </Button>
              <Button type="submit">{dialog === 'edit' ? 'Save changes' : 'Add holiday'}</Button>
            </div>
          </form>
        </Modal>
      )}
      <Toast message={toast} />
    </>
  );
}
