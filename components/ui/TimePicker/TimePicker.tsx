"use client";

import InputField from "../InputField/InputField";
import styles from "./TimePicker.module.scss";

interface TimePickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
}

const TimePicker = ({
  label,
  value,
  onChange,
  onBlur,
  placeholder = "09:00",
  required = false,
  error,
  disabled = false,
}: TimePickerProps) => {
  return (
    <div className={styles.timePicker}>
      <InputField
        label={label}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        type="time"
        required={required}
        disabled={disabled}
      />
      {error && (
        <span className="text-red-500 text-sm mt-1 block">{error}</span>
      )}
    </div>
  );
};

export default TimePicker;

