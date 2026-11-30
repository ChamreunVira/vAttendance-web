export function Pagination({
  page,
  pages,
  onPageChange,
}: {
  page: number;
  pages: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
      <span>Page {page} of {pages}</span>
      <div className="flex gap-1">
        <button disabled={page <= 1} onClick={() => onPageChange(page - 1)} className="rounded-md border border-slate-200 px-2.5 py-1.5 hover:bg-slate-50">Previous</button>
        <button disabled={page >= pages} onClick={() => onPageChange(page + 1)} className="rounded-md border border-slate-200 px-2.5 py-1.5 hover:bg-slate-50">Next</button>
      </div>
    </div>
  );
}
