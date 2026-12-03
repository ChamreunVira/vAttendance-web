'use client';

import { useMemo, useState } from 'react';
import { Building2, CalendarDays, Check, Eye, Plus, Search, Users } from 'lucide-react';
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
import { departments, employees as mockEmployees, departmentName } from '@/data/mockData';
import type { Employee } from '@/types';

const pageSize = 7;

export default function EmployeesPage() {
  const [employees, setEmployees] = useState(mockEmployees);
  const [query, setQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All departments');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<'create' | 'edit' | 'detail' | null>(null);
  const [selected, setSelected] = useState<Employee | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [position, setPosition] = useState('');
  const [departmentId, setDepartmentId] = useState(departments[0].id);
  const [hireDate, setHireDate] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const filteredEmployees = useMemo(
    () =>
      employees.filter((employee) => {
        const matchesQuery = `${employee.fullName} ${employee.employeeCode} ${employee.email} ${employee.position}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesDepartment =
          departmentFilter === 'All departments' || departmentName(employee.departmentId) === departmentFilter;
        const matchesStatus = statusFilter === 'All statuses' || employee.status === statusFilter;
        return matchesQuery && matchesDepartment && matchesStatus;
      }),
    [employees, query, departmentFilter, statusFilter],
  );
  const pageCount = Math.max(1, Math.ceil(filteredEmployees.length / pageSize));
  const pageEmployees = filteredEmployees.slice((page - 1) * pageSize, page * pageSize);
  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2600);
  };

  const openCreate = () => {
    setSelected(null);
    setName('');
    setEmail('');
    setPhone('');
    setPosition('');
    setHireDate('');
    setDepartmentId(departments[0].id);
    setDialog('create');
  };

  const openEdit = (employee: Employee) => {
    setSelected(employee);
    setName(employee.fullName);
    setEmail(employee.email);
    setPhone(employee.phone);
    setPosition(employee.position);
    setHireDate(employee.hireDate);
    setDepartmentId(employee.departmentId);
    setDialog('edit');
  };

  const saveEmployee = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    if (selected) {
      setEmployees((current) =>
        current.map((employee) =>
          employee.id === selected.id
            ? { ...employee, fullName: name, email, phone, position, hireDate, departmentId }
            : employee,
        ),
      );
      notify('Employee updated in this demo.');
    } else {
      const nextEmployee: Employee = {
        id: `demo-${Date.now()}`,
        employeeCode: `ATX-${String(employees.length + 1).padStart(3, '0')}`,
        fullName: name,
        email,
        phone,
        departmentId,
        position,
        gender: 'Female',
        hireDate: hireDate || new Date().toISOString().slice(0, 10),
        status: 'Active',
        avatar: name
          .split(' ')
          .map((part) => part[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
      };
      setEmployees((current) => [nextEmployee, ...current]);
      notify('Employee added in this demo.');
    }
    setDialog(null);
  };

  const rows = pageEmployees.map((employee, index) => [
    <span key="number" className="tabular-nums">
      {(page - 1) * pageSize + index + 1}
    </span>,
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
    employee.position,
    <span key="email" className="text-slate-600">
      {employee.email}
    </span>,
    <StatusBadge key="status" status={employee.status} />,
    <div key="actions" className="flex items-center gap-1">
      <button
        onClick={() => {
          setSelected(employee);
          setDialog('detail');
        }}
        aria-label={`View ${employee.fullName}`}
        className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700"
      >
        <Eye size={16} />
      </button>
      <button
        onClick={() => openEdit(employee)}
        className="rounded-lg px-2 py-1.5 text-xs font-semibold text-amber-600 hover:bg-amber-50"
      >
        Edit
      </button>
    </div>,
  ]);

  return (
    <>
      <PageHeader title="Employees" description="Manage your people, roles, and employment details.">
        <Button onClick={openCreate}>
          <Plus size={16} />
          Add Employee
        </Button>
      </PageHeader>
      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Employees" value="48" trend="↑ 2 this month" tone="blue" icon={<Users size={21} />} />
        <StatCard label="Active" value="45" trend="93.8% of workforce" tone="green" icon={<Check size={21} />} />
        <StatCard
          label="On Leave"
          value="2"
          trend="Returning this week"
          tone="amber"
          icon={<CalendarDays size={21} />}
        />
        <StatCard
          label="Departments"
          value="6"
          trend="Across the company"
          tone="violet"
          icon={<Building2 size={21} />}
        />
      </div>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex min-h-14 items-center justify-between border-b border-slate-100 px-5">
          <h2 className="font-semibold">Employee Directory</h2>
          <span className="text-xs text-slate-500">{filteredEmployees.length} employees</span>
        </div>
        <div className="flex flex-col gap-2.5 border-b border-slate-100 p-4 md:flex-row">
          <label className="relative flex-1">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search employees..."
              aria-label="Search employees"
              className={`${inputClass} pl-9`}
            />
          </label>
          <select
            aria-label="Filter employees by department"
            value={departmentFilter}
            onChange={(event) => {
              setDepartmentFilter(event.target.value);
              setPage(1);
            }}
            className={`${inputClass} md:w-52`}
          >
            <option>All departments</option>
            {departments.map((department) => (
              <option key={department.id}>{department.name}</option>
            ))}
          </select>
          <select
            aria-label="Filter employees by status"
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value);
              setPage(1);
            }}
            className={`${inputClass} md:w-44`}
          >
            <option>All statuses</option>
            <option>Active</option>
            <option>On leave</option>
            <option>Inactive</option>
          </select>
        </div>
        <DataTable
          columns={['#', 'Employee', 'Department', 'Position', 'Email', 'Status', 'Actions']}
          rows={rows}
          empty="No employees match these filters."
        />
        <Pagination page={page} pages={pageCount} onPageChange={setPage} />
      </section>
      {(dialog === 'create' || dialog === 'edit') && (
        <Modal title={`${dialog === 'edit' ? 'Edit' : 'Add'} Employee`} onClose={() => setDialog(null)}>
          <form onSubmit={saveEmployee} className="space-y-4">
            <Field label="Full name">
              <input required value={name} onChange={(event) => setName(event.target.value)} className={inputClass} />
            </Field>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Email">
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Phone">
                <input value={phone} onChange={(event) => setPhone(event.target.value)} className={inputClass} />
              </Field>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Position">
                <input value={position} onChange={(event) => setPosition(event.target.value)} className={inputClass} />
              </Field>
              <Field label="Department">
                <select
                  value={departmentId}
                  onChange={(event) => setDepartmentId(event.target.value)}
                  className={inputClass}
                >
                  {departments.map((department) => (
                    <option key={department.id} value={department.id}>
                      {department.name}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Hire date">
              <input
                type="date"
                value={hireDate}
                onChange={(event) => setHireDate(event.target.value)}
                className={inputClass}
              />
            </Field>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setDialog(null)}>
                Cancel
              </Button>
              <Button type="submit">{dialog === 'edit' ? 'Save changes' : 'Add employee'}</Button>
            </div>
          </form>
        </Modal>
      )}
      {dialog === 'detail' && selected && (
        <Modal title="Employee Profile" onClose={() => setDialog(null)}>
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-blue-100 font-bold text-blue-700">
                {selected.avatar}
              </span>
              <div>
                <p className="font-semibold">{selected.fullName}</p>
                <p className="text-sm text-slate-500">
                  {selected.employeeCode} · {selected.position}
                </p>
              </div>
              <StatusBadge status={selected.status} />
            </div>
            <ProfileField label="Department" value={departmentName(selected.departmentId)} />
            <ProfileField label="Email" value={selected.email} />
            <ProfileField label="Phone" value={selected.phone} />
            <ProfileField label="Hire date" value={selected.hireDate} />
            <ProfileField label="Gender" value={selected.gender} />
          </div>
        </Modal>
      )}
      <Toast message={toast} />
    </>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-100 pb-3 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );
}
