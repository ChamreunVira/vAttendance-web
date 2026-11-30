import { Field } from '@/components/Field';
import { inputClass } from '@/components/inputClass';

type TimePickerProps = {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
};

export function TimePicker({ label, value, defaultValue, onChange, className }: TimePickerProps) {
  return (
    <Field label={label} className={className}>
      <input
        type="time"
        value={value}
        defaultValue={defaultValue}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        className={inputClass}
      />
    </Field>
  );
}
