import { useId } from 'react';
import { inputClass } from '@/components/inputClass';

export function DateRangePicker({
  label,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  defaultStartDate,
  defaultEndDate,
}: {
  label: string;
  startDate?: string;
  endDate?: string;
  onStartDateChange?: (value: string) => void;
  onEndDateChange?: (value: string) => void;
  defaultStartDate?: string;
  defaultEndDate?: string;
}) {
  const id = useId();
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-xs font-semibold text-slate-600">{label}</legend>
      <div className="grid grid-cols-2 gap-2">
        <label className="sr-only" htmlFor={`${id}-start`}>Start date</label>
        <input id={`${id}-start`} type="date" value={startDate} defaultValue={defaultStartDate} onChange={onStartDateChange ? (event) => onStartDateChange(event.target.value) : undefined} className={inputClass} />
        <label className="sr-only" htmlFor={`${id}-end`}>End date</label>
        <input id={`${id}-end`} type="date" value={endDate} defaultValue={defaultEndDate} onChange={onEndDateChange ? (event) => onEndDateChange(event.target.value) : undefined} className={inputClass} />
      </div>
    </fieldset>
  );
}
