import { Check } from 'lucide-react';

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <div role="status" className="fixed bottom-5 right-5 z-[100] flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
      <Check size={17} strokeWidth={1.8} className="text-emerald-400" />
      {message}
    </div>
  );
}
