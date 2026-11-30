import type { ReactNode } from 'react';

interface PanelProps {
  title: string;
  icon?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function Panel({ title, icon, action, children, className = '', contentClassName = '' }: PanelProps) {
  return (
    <section
      className={`h-fit min-w-0 self-start overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,.025)] ${className}`}
    >
      {/* Panel Header */}
      <div className="flex min-h-[55px] items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          {icon && <span className="shrink-0 text-blue-600">{icon}</span>}

          <h2 className="truncate text-[15px] font-semibold tracking-tight text-slate-900">{title}</h2>
        </div>

        {action && <div className="flex shrink-0 items-center">{action}</div>}
      </div>

      {/* Panel Content */}
      <div className={`min-w-0 ${contentClassName}`}>{children}</div>
    </section>
  );
}
