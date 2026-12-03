import type { ReactNode } from 'react';

type StatTone = 'blue' | 'green' | 'amber' | 'red' | 'violet';

export function StatCard({
  label,
  value,
  trend,
  tone = 'blue',
  icon,
  values,
}: {
  label: string;
  value: string;
  trend: string;
  tone?: StatTone;
  icon: ReactNode;
  values?: number[];
}) {
  const tones = {
    blue: { bubble: 'bg-blue-100 text-blue-600', line: '#3b82f6', wash: '#eff6ff' },
    green: { bubble: 'bg-emerald-100 text-emerald-600', line: '#34d399', wash: '#ecfdf5' },
    amber: { bubble: 'bg-amber-100 text-amber-600', line: '#f59e0b', wash: '#fffbeb' },
    red: { bubble: 'bg-rose-100 text-rose-600', line: '#fb7185', wash: '#fff1f2' },
    violet: { bubble: 'bg-violet-100 text-violet-600', line: '#8b5cf6', wash: '#f5f3ff' },
  }[tone];
  const points = (values ?? [2, 4, 3, 6, 4, 7, 6, 9])
    .map((point, index, list) => `${(index / (list.length - 1)) * 100},${27 - point * 2.3}`)
    .join(' ');
  const gradientId = `fill-${tone}-${label.replace(/\W/g, '')}`;

  return (
    <div className="relative min-h-26.25 overflow-hidden rounded-md border border-slate-200 bg-white px-4 py-4 shadow-[0_1px_2px_rgba(15,23,42,.025)]">
      <div className="relative z-10 flex items-start gap-3">
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${tones.bubble}`}>{icon}</span>
        <div>
          <div className="tabular-nums text-[25px] font-bold leading-7 tracking-tight text-slate-900">{value}</div>
          <div className="mt-1 text-[12px] font-medium text-slate-600">{label}</div>
          <div
            className={`mt-1 text-[12px] font-semibold ${trend.startsWith('↓') ? 'text-rose-600' : 'text-emerald-600'}`}
          >
            {trend}
          </div>
        </div>
      </div>
      <svg
        className="absolute bottom-2 right-2 h-18 w-24"
        viewBox="0 0 100 30"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={tones.line} stopOpacity=".2" />
            <stop offset="1" stopColor={tones.wash} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={`0,30 ${points} 100,30`} fill={`url(#${gradientId})`} />
        <polyline
          points={points}
          fill="none"
          stroke={tones.line}
          strokeWidth="1.7"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
