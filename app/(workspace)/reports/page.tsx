'use client';

import { useState } from 'react';
import {
  CalendarDays,
  Clock,
  Download,
  TrendingUp,
  Building2,
  BarChart2,
  type LucideIcon,
  CircleExclamationPoint,
} from 'lucide-react';
import { DateRangePicker } from '@/components/DateRangePicker';
import { Button } from '@/components/Button';
import { DataTable } from '@/components/DataTable';
import { PageHeader } from '@/components/PageHeader';
import { Panel } from '@/components/Panel';
import { Sparkline } from '@/components/Sparkline';
import { StatCard } from '@/components/StatCard';
import { Toast } from '@/components/Toast';
import { departments } from '@/data/mockData';

const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
const STROKE = 1.8;
const metrics: {
  label: string;
  value: string;
  trend: string;
  icon: LucideIcon;
  tone: 'blue' | 'green' | 'red' | 'violet';
}[] = [
  { label: 'Attendance Rate', value: '96.3%', trend: '↑ 0.5% vs last month', icon: CalendarDays, tone: 'blue' },
  { label: 'Late Arrival Rate', value: '1.8%', trend: '↓ 0.2% vs last month', icon: Clock, tone: 'green' },
  { label: 'Absence Rate', value: '1.9%', trend: '↓ 0.3% vs last month', icon: CircleExclamationPoint, tone: 'red' },
  { label: 'Overtime', value: '2.1h', trend: '↑ 0.4h vs last month', icon: Clock, tone: 'violet' },
];

const monthlyValues = [
  { attendance: 95.8, late: 2.1, absence: 2.1, overtime: 1.8 },
  { attendance: 96.1, late: 1.9, absence: 2.0, overtime: 2.0 },
  { attendance: 96.4, late: 1.8, absence: 1.8, overtime: 2.1 },
  { attendance: 96.2, late: 1.9, absence: 1.9, overtime: 2.0 },
  { attendance: 96.5, late: 1.7, absence: 1.8, overtime: 2.2 },
  { attendance: 96.3, late: 1.8, absence: 1.9, overtime: 2.1 },
];

function ReportFilters() {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <DateRangePicker label="Report date range" defaultStartDate="2025-06-01" defaultEndDate="2025-11-30" />
      <label className="block">
        <span className="mb-1.5 block text-xs font-semibold text-slate-600">Department</span>
        <select className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700">
          <option>All departments</option>
          {departments.map((department) => (
            <option key={department.id}>{department.name}</option>
          ))}
        </select>
      </label>
    </div>
  );
}

function AttendanceTrendChart() {
  return (
    <>
      <div className="grid grid-cols-6 gap-3 px-5 pb-5 pt-7">
        {months.map((month, index) => (
          <div key={month} className="flex flex-col items-center gap-2">
            <div className="flex h-48 w-full items-end justify-center gap-1 rounded-t bg-slate-50 px-2">
              <div
                className="w-1/2 rounded-t bg-blue-500"
                style={{ height: `${[73, 78, 84, 80, 88, 83][index]}%` }}
                title="Present"
              />
              <div
                className="w-1/2 rounded-t bg-rose-300"
                style={{ height: `${[22, 19, 16, 19, 14, 17][index]}%` }}
                title="Absent"
              />
            </div>
            <span className="text-xs text-slate-500">{month}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-5 pb-4 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <i className="h-2 w-2 rounded-full bg-blue-500" />
          Present
        </span>
        <span className="flex items-center gap-1.5">
          <i className="h-2 w-2 rounded-full bg-rose-300" />
          Absent
        </span>
      </div>
    </>
  );
}

function DepartmentComparison() {
  const values = [98, 96, 95, 94, 97, 92];
  return (
    <div className="space-y-4 p-5">
      {departments.map((department, index) => (
        <div key={department.id} className="grid grid-cols-[110px_1fr_42px] items-center gap-3 text-xs">
          <span className="truncate text-slate-600">{department.name}</span>
          <div className="h-2.5 rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-blue-500" style={{ width: `${values[index]}%` }} />
          </div>
          <span className="tabular-nums text-right font-semibold text-slate-700">{values[index]}%</span>
        </div>
      ))}
    </div>
  );
}

export default function ReportsPage() {
  const [toast, setToast] = useState<string | null>(null);

  const exportSample = () => {
    const csv = [
      'Month,Attendance Rate,Late Rate,Absence Rate,Overtime',
      ...months.map((month, index) => {
        const report = monthlyValues[index];
        return `${month} 2025,${report.attendance}%,${report.late}%,${report.absence}%,${report.overtime}h`;
      }),
    ].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'attendix-monthly-report.csv';
    link.click();
    URL.revokeObjectURL(url);
    setToast('Sample report downloaded.');
    window.setTimeout(() => setToast(null), 2600);
  };

  const tableRows = months.map((month, index) => {
    const report = monthlyValues[index];
    return [
      <span key="month" className="font-semibold text-slate-900">
        {month} 2025
      </span>,
      `${report.attendance}%`,
      `${report.late}%`,
      `${report.absence}%`,
      `${report.overtime}h`,
      <div key="trend" className="w-20">
        <Sparkline color={index > 2 ? '#10b981' : '#2563eb'} />
      </div>,
    ];
  });

  return (
    <>
      <PageHeader title="Reports" description="Explore attendance trends and prepare a sample export.">
        <Button onClick={exportSample}>
          <Download size={16} strokeWidth={STROKE} />
          Export CSV
        </Button>
      </PageHeader>
      <div className="mb-4">
        <ReportFilters />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <StatCard key={metric.label} {...metric} icon={<metric.icon size={21} strokeWidth={STROKE} />} />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Panel title="Attendance Trends" icon={<TrendingUp size={19} strokeWidth={STROKE} />}>
          <AttendanceTrendChart />
        </Panel>
        <Panel title="Department Comparison" icon={<Building2 size={19} strokeWidth={STROKE} />}>
          <DepartmentComparison />
        </Panel>
      </div>
      <Panel className="mt-4" title="Monthly Attendance Report" icon={<BarChart2 size={19} strokeWidth={STROKE} />}>
        <DataTable
          columns={['Month', 'Attendance Rate', 'Late Rate', 'Absence Rate', 'Overtime', 'Trend']}
          rows={tableRows}
        />
      </Panel>
      <Toast message={toast} />
    </>
  );
}
