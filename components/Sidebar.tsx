'use client';
import {
  ArrowRight,
  BarChart2,
  Briefcase,
  Building2,
  CalendarCheck,
  CalendarHeart,
  CalendarRange,
  ClipboardCheck,
  ClipboardList,
  LayoutDashboard,
  LucideIcon,
  Settings,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';

const STROKE = 1.8;

const navigation: { label: string; href: string; icon: LucideIcon }[] = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Employees', href: '/employees', icon: Users },
  { label: 'Departments', href: '/departments', icon: Building2 },
  { label: 'Attendance', href: '/attendance', icon: ClipboardCheck },
  { label: 'Leave Management', href: '/leaves', icon: ClipboardList },
  { label: 'Schedule & Shifts', href: '/schedules', icon: CalendarRange },
  { label: 'Holidays', href: '/holidays', icon: CalendarHeart },
  { label: 'Reports', href: '/reports', icon: BarChart2 },
  { label: 'Settings', href: '/settings', icon: Settings },
];

const Sidebar = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-62 flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
    >
      <Link href="/" onClick={closeMobile} className="flex h-19 items-center gap-3 border-b border-slate-100 px-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
          <CalendarCheck size={22} strokeWidth={2} />
        </span>
        <span>
          <span className="block text-[18px] font-bold tracking-tight">
            v<span className="text-blue-600">A</span>ttendance
          </span>
          <span className="block text-xs text-slate-500">Attendance System</span>
        </span>
      </Link>
      <nav aria-label="Main navigation" className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        {navigation.map((item) => {
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMobile}
              aria-current={active ? 'page' : undefined}
              className={`relative flex h-11 items-center gap-3 rounded-lg px-3 text-[14px] font-medium transition-colors ${active ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              {active && <span className="absolute inset-y-2 left-0 w-0.75 rounded-r bg-blue-600" />}
              <item.icon size={19} strokeWidth={STROKE} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="m-4 rounded-xl bg-blue-50/80 px-4 py-4 text-center">
        <span className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <Briefcase size={21} strokeWidth={STROKE} />
        </span>
        <p className="text-sm font-semibold text-slate-800">Build a better workplace</p>
        <p className="mt-1 text-xs text-slate-500">Small steps make teams stronger.</p>
        <button
          onClick={() => alert('vAttendance brings your people operations together.')}
          className="mt-3 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          Learn more <ArrowRight size={14} strokeWidth={STROKE} />
        </button>
      </div>
      <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400">vAttendance · Phnom Penh</div>
    </aside>
  );
};

export default Sidebar;
