'use client';

import { useMemo, useState } from 'react';
import { Building2, Check, Eye, Plus, Search, Users } from 'lucide-react';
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
import { departments as mockDepartments } from '@/data/mockData';
import type { Department } from '@/types';

const pageSize = 7;

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState(mockDepartments);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<'create' | 'edit' | 'detail' | null>(null);
  const [selected, setSelected] = useState<Department | null>(null);
  const [name, setName] = useState('');
  const [manager, setManager] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const filtered = useMemo(
    () =>
      departments.filter(
        (department) =>
          `${department.name} ${department.manager}`.toLowerCase().includes(query.toLowerCase()) &&
          (statusFilter === 'All statuses' || department.status === statusFilter),
      ),
    [departments, query, statusFilter],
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
    setManager('');
    setDialog('create');
  };
  const openEdit = (department: Department) => {
    setSelected(department);
    setName(department.name);
    setManager(department.manager);
    setDialog('edit');
  };
  const saveDepartment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selected) {
      setDepartments((items) =>
        items.map((item) => (item.id === selected.id ? { ...item, name: name.trim(), manager: manager.trim() } : item)),
      );
      notify('Department updated in this demo.');
    } else {
      setDepartments((items) => [
        ...items,
        { id: `dept-${Date.now()}`, name: name.trim(), manager: manager.trim(), employeeCount: 0, status: 'Active' },
      ]);
      notify('Department added in this demo.');
    }
    setDialog(null);
  };
  const rows = visible.map((department) => [
    <span key="name" className="font-semibold text-slate-900">
      {department.name}
      <span className="ml-2 text-xs font-normal text-slate-400">{department.id.toUpperCase()}</span>
    </span>,
    <span key="count">{department.employeeCount} employees</span>,
    department.manager,
    <StatusBadge key="status" status={department.status} />,
    <div key="actions" className="flex gap-1">
      <button
        onClick={() => {
          setSelected(department);
          setDialog('detail');
        }}
        aria-label={`View ${department.name}`}
        className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700"
      >
        <Eye size={16} />
      </button>
      <button
        onClick={() => openEdit(department)}
        className="rounded-lg px-2 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-50"
      >
        Edit
      </button>
    </div>,
  ]);

  return (
    <>
      <PageHeader title="Departments" description="Organize teams and keep department ownership up to date.">
        <Button onClick={openCreate}>
          <Plus size={16} />
          Add Department
        </Button>
      </PageHeader>
      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Departments"
          value={String(departments.length)}
          trend="Across the company"
          tone="blue"
          icon={<Building2 size={21} />}
        />
        <StatCard label="Employees" value="48" trend="Across all teams" tone="green" icon={<Users size={21} />} />
        <StatCard
          label="Active Teams"
          value={String(departments.filter((item) => item.status === 'Active').length)}
          trend="Operating today"
          tone="violet"
          icon={<Check size={21} />}
        />
        <StatCard label="Avg. Team Size" value="8" trend="People per team" tone="amber" icon={<Users size={21} />} />
      </div>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex min-h-14 items-center justify-between border-b border-slate-100 px-5">
          <h2 className="font-semibold">Department Directory</h2>
          <span className="text-xs text-slate-500">{filtered.length} departments</span>
        </div>
        <div className="flex flex-col gap-2.5 border-b border-slate-100 p-4 sm:flex-row">
          <label className="relative flex-1">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search departments or managers..."
              aria-label="Search departments"
              className={`${inputClass} pl-9`}
            />
          </label>
          <select
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value);
              setPage(1);
            }}
            aria-label="Filter department status"
            className={`${inputClass} sm:w-48`}
          >
            <option>All statuses</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>
        <DataTable
          columns={['Department', 'Team size', 'Manager', 'Status', 'Actions']}
          rows={rows}
          empty="No departments match these filters."
        />
        <Pagination page={page} pages={pages} onPageChange={setPage} />
      </section>
      {(dialog === 'create' || dialog === 'edit') && (
        <Modal title={`${dialog === 'edit' ? 'Edit' : 'Add'} Department`} onClose={() => setDialog(null)}>
          <form onSubmit={saveDepartment} className="space-y-4">
            <Field label="Department name">
              <input required value={name} onChange={(event) => setName(event.target.value)} className={inputClass} />
            </Field>
            <Field label="Department manager">
              <input
                required
                value={manager}
                onChange={(event) => setManager(event.target.value)}
                className={inputClass}
              />
            </Field>
            <p className="text-xs text-slate-500">Changes are temporary and reset when this page refreshes.</p>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setDialog(null)}>
                Cancel
              </Button>
              <Button type="submit">{dialog === 'edit' ? 'Save changes' : 'Add department'}</Button>
            </div>
          </form>
        </Modal>
      )}
      {dialog === 'detail' && selected && (
        <Modal title="Department details" onClose={() => setDialog(null)}>
          <div className="space-y-3">
            <InfoRow label="Department" value={selected.name} />
            <InfoRow label="Manager" value={selected.manager} />
            <InfoRow label="Team size" value={`${selected.employeeCount} employees`} />
            <InfoRow label="Status" value={selected.status} />
          </div>
        </Modal>
      )}
      <Toast message={toast} />
    </>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-100 pb-3 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );
}
