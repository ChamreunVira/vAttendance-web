'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import { Users, Building2, Search, Bell, ChevronDown, Menu, type LucideIcon } from 'lucide-react';
import { departments, employees } from '@/data/mockData';
import Sidebar from './Sidebar';

const STROKE = 1.8;

export function RootLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchResults =
    query.trim().length > 1
      ? [
          ...employees
            .filter((employee) =>
              `${employee.fullName} ${employee.employeeCode} ${employee.position}`
                .toLowerCase()
                .includes(query.toLowerCase()),
            )
            .slice(0, 4)
            .map((employee) => ({
              label: employee.fullName,
              sublabel: `${employee.employeeCode} · ${employee.position}`,
              href: '/employees',
              icon: Users as LucideIcon,
            })),
          ...departments
            .filter((department) => department.name.toLowerCase().includes(query.toLowerCase()))
            .slice(0, 3)
            .map((department) => ({
              label: department.name,
              sublabel: 'Department',
              href: '/departments',
              icon: Building2 as LucideIcon,
            })),
        ]
      : [];
  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="min-h-screen bg-[#f8faff] text-slate-900">
      {mobileOpen && (
        <button
          className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"
          aria-label="Close navigation"
          onClick={closeMobile}
        />
      )}
      <Sidebar />
      <div className="lg:pl-62">
        <header className="sticky top-0 z-30 flex h-17 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-7">
          <button
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Open navigation"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={20} strokeWidth={STROKE} />
          </button>
          <div className="relative flex w-full max-w-120 items-center">
            <Search size={19} strokeWidth={STROKE} className="absolute left-3.5 z-10 text-slate-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setQuery('');
                if (event.key === 'Enter' && searchResults[0]) {
                  window.location.href = searchResults[0].href;
                  setQuery('');
                }
              }}
              placeholder="Search employees, departments..."
              aria-label="Search workspace"
              className="h-10 w-full rounded-full border border-transparent bg-slate-100/80 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-200 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
            {searchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
                {searchResults.map((result) => (
                  <Link
                    key={`${result.href}-${result.label}`}
                    href={result.href}
                    onClick={() => setQuery('')}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-50 text-blue-600">
                      <result.icon size={17} strokeWidth={STROKE} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-slate-800">{result.label}</span>
                      <span className="block text-xs text-slate-500">{result.sublabel}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <div className="relative">
              <button
                aria-label="Notifications"
                aria-expanded={notificationOpen}
                onClick={() => {
                  setNotificationOpen(!notificationOpen);
                  setProfileOpen(false);
                }}
                className="relative grid h-10 w-10 place-items-center rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <Bell size={21} strokeWidth={STROKE} />
                <span className="absolute right-1 top-1 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                  3
                </span>
              </button>
              {notificationOpen && (
                <div className="absolute right-0 top-12 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">Notifications</p>
                    <span className="text-xs text-blue-600">3 new</span>
                  </div>
                  <div className="mt-3 space-y-3 text-sm">
                    <p className="border-t border-slate-100 pt-3 text-slate-600">
                      <b className="text-slate-900">2 leave requests</b> need your review.
                    </p>
                    <p className="border-t border-slate-100 pt-3 text-slate-600">
                      <b className="text-slate-900">Daily attendance</b> is ready to review.
                    </p>
                  </div>
                </div>
              )}
            </div>
            <div className="relative">
              <button
                aria-expanded={profileOpen}
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotificationOpen(false);
                }}
                className="flex items-center gap-2.5 rounded-lg px-1.5 py-1 text-left hover:bg-slate-50"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-slate-200 to-slate-300 text-sm font-bold text-slate-700 ring-2 ring-white">
                  CV
                </span>
                <span className="hidden sm:block">
                  <span className="block text-[13px] font-semibold text-slate-900">Chamreun Vira</span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    Admin <ChevronDown size={13} strokeWidth={STROKE} />
                  </span>
                </span>
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-12 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                  <p className="px-3 py-2 text-xs text-slate-500">Signed in as Admin</p>
                  <Link
                    href="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-50"
                  >
                    Profile settings
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1600px] py-4 sm:py-6 lg:py-7">{children}</main>
      </div>
    </div>
  );
}
