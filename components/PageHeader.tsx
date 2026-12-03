import type { ReactNode } from 'react';

export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        {/* <div className="mb-1 text-xs font-medium text-slate-400">
          Workspace <span className="px-1">/</span> <span className="text-slate-500">{title}</span>
        </div> */}
        <h1 className="text-[24px] font-bold tracking-tight text-slate-900 sm:text-[27px]">{title}</h1>
        <p className="mt-1 text-sm text-slate-600">{description}</p>
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}
