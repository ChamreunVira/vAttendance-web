import type { ReactNode } from 'react';

export function DataTable({
  columns,
  rows,
  empty = 'No records found.',
}: {
  columns: string[];
  rows: ReactNode[][];
  empty?: string;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left">
        <thead>
          <tr className="bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            {columns.map((column) => (
              <th key={column} className="px-4 py-3 first:pl-5">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-[13px] text-slate-700">
          {rows.length ? rows.map((row, index) => (
            <tr key={index} className="transition-colors hover:bg-slate-50/70">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-4 py-3 first:pl-5">{cell}</td>
              ))}
            </tr>
          )) : (
            <tr><td colSpan={columns.length} className="px-5 py-12 text-center text-sm text-slate-500">{empty}</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
