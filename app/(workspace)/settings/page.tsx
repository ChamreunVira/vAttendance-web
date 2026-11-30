"use client";

import { useState } from "react";
import { Check, Building2, Clock, CalendarDays, Bell, UserRound } from "lucide-react";
import { TimePicker } from "@/components/TimePicker";
import { Button } from "@/components/Button";
import { Field } from "@/components/Field";
import { inputClass } from "@/components/inputClass";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { Toast } from "@/components/Toast";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function SettingsPage() {
  const [workDays, setWorkDays] = useState(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);
  const [preferences, setPreferences] = useState({ attendance: true, leave: true, weekly: false });
  const [toast, setToast] = useState<string | null>(null);

  const toggleDay = (day: string) => {
    setWorkDays((current) => current.includes(day)
      ? current.filter((item) => item !== day)
      : [...current, day]);
  };

  const saveSettings = () => {
    setToast("Settings saved in this demo session.");
    window.setTimeout(() => setToast(null), 2600);
  };

  return <>
    <PageHeader title="Settings" description="Configure your company profile and attendance preferences.">
      <Button onClick={saveSettings}><Check size={16} />Save Settings</Button>
    </PageHeader>
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(300px,.8fr)]">
      <div className="space-y-4">
        <Panel title="Company Information" icon={<Building2 size={19} />}>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
            <Field label="Company name"><input defaultValue="AttendiX Cambodia" className={inputClass} /></Field>
            <Field label="Contact email"><input type="email" defaultValue="people@attendix.co" className={inputClass} /></Field>
            <Field label="Phone number"><input defaultValue="+855 23 555 010" className={inputClass} /></Field>
            <Field label="Office location"><input defaultValue="Phnom Penh, Cambodia" className={inputClass} /></Field>
          </div>
        </Panel>
        <Panel title="Attendance Rules" icon={<Clock size={19} />}>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
            <TimePicker label="Default shift start" defaultValue="08:00" />
            <TimePicker label="Default shift end" defaultValue="17:00" />
            <Field label="Grace period (minutes)"><input type="number" defaultValue="15" min="0" className={inputClass} /></Field>
            <Field label="Time format"><select className={inputClass}><option>12-hour (AM/PM)</option><option>24-hour</option></select></Field>
            <Field label="Date format"><select className={inputClass}><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select></Field>
          </div>
        </Panel>
        <Panel title="Working Days" icon={<CalendarDays size={19} />}>
          <div className="flex flex-wrap gap-2 p-5">
            {days.map((day) => <button key={day} onClick={() => toggleDay(day)} aria-pressed={workDays.includes(day)} className={`rounded-lg border px-3 py-2 text-xs font-semibold ${workDays.includes(day) ? "border-blue-200 bg-blue-50 text-blue-700" : "border-slate-200 text-slate-500"}`}>{day.slice(0, 3)}</button>)}
          </div>
        </Panel>
      </div>
      <div className="space-y-4">
        <Panel title="Notification Preferences" icon={<Bell size={19} />}>
          <div className="divide-y divide-slate-100">
            <Preference checked={preferences.attendance} onChange={(checked) => setPreferences((current) => ({ ...current, attendance: checked }))} title="Daily attendance summary" description="A summary of team attendance each morning." />
            <Preference checked={preferences.leave} onChange={(checked) => setPreferences((current) => ({ ...current, leave: checked }))} title="Leave request updates" description="When a request is submitted or reviewed." />
            <Preference checked={preferences.weekly} onChange={(checked) => setPreferences((current) => ({ ...current, weekly: checked }))} title="Weekly report email" description="A weekly snapshot of attendance trends." />
          </div>
        </Panel>
        <Panel title="Profile Settings" icon={<UserRound size={19} />}>
          <div className="space-y-4 p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-slate-200 font-bold text-slate-700">CV</span>
              <div><p className="font-semibold">Chamreun Vira</p><p className="text-xs text-slate-500">Administrator</p></div>
            </div>
            <Field label="Display name"><input defaultValue="Chamreun Vira" className={inputClass} /></Field>
            <Field label="Work email"><input type="email" defaultValue="chamreun@attendix.co" className={inputClass} /></Field>
            <Button variant="secondary" className="w-full" onClick={() => setToast("Profile updated for this demo.")}>Update Profile</Button>
          </div>
        </Panel>
        <p className="px-1 text-xs leading-5 text-slate-400">Settings are a frontend preview. Values are not stored after refresh.</p>
      </div>
    </div>
    <Toast message={toast} />
  </>;
}

function Preference({ checked, onChange, title, description }: { checked: boolean; onChange: (checked: boolean) => void; title: string; description: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 p-4">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="mt-1 h-4 w-4 accent-blue-600" />
      <span><span className="block text-sm font-semibold">{title}</span><span className="mt-1 block text-xs leading-5 text-slate-500">{description}</span></span>
    </label>
  );
}
