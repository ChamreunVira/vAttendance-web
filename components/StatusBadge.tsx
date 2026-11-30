export function StatusBadge({ status }: { status: string }) {
  const key = status.toLowerCase();
  const style =
    key.includes('present') || key.includes('approved') || key === 'active'
      ? 'bg-emerald-100 text-emerald-800'
      : key.includes('late') || key.includes('pending') || key.includes('half')
        ? 'bg-amber-100 text-amber-800'
        : key.includes('absent') || key.includes('reject') || key === 'inactive'
          ? 'bg-rose-100 text-rose-700'
          : key.includes('leave')
            ? 'bg-blue-100 text-blue-800'
            : key.includes('early')
              ? 'bg-violet-100 text-violet-800'
              : 'bg-slate-100 text-slate-700';

  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none ${style}`}>
      {status}
    </span>
  );
}
