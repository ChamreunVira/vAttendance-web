import { Field } from '@/components/Field';
import { inputClass } from '@/components/inputClass';

type DatePickerProps = {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
};

export function DatePicker({ label, value, defaultValue, onChange, className }: DatePickerProps) {
  return (
    <Field label={label} className={className}>
      <input
        type="date"
        value={value}
        defaultValue={defaultValue}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        className={inputClass}
      />
    </Field>
  );
}
