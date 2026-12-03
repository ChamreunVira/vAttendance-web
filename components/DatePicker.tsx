'use client';
import { Field } from '@/components/Field';
import { inputClass } from '@/components/inputClass';
import { CalendarDays } from 'lucide-react';
import { useRef } from 'react';

type DatePickerProps = {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
};

export function DatePicker({ label, value, defaultValue, onChange, className }: DatePickerProps) {
  const dateInputRef = useRef<HTMLInputElement>(null);
  return (
    <Field label={label} className={className}>
      <div className="relative">
        <button
          type="button"
          onClick={() => dateInputRef.current?.showPicker()}
          className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          aria-label="Open date picker"
        >
          <CalendarDays size={18} />
        </button>

        <input
          ref={dateInputRef}
          type="date"
          value={value}
          defaultValue={defaultValue}
          onChange={onChange ? (event) => onChange(event.target.value) : undefined}
          className={`${inputClass} pl-10 [&::-webkit-calendar-picker-indicator]:hidden`}
        />
      </div>
    </Field>
  );
}
