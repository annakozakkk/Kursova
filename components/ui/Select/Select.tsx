import React from "react";
import clsx from "clsx";
import styles from "./Select.module.scss";
interface SelectOption {
  value: string | number;
  label: string;
}

interface SelectProps {
  selectLabel?: string;
  labelIcon?: React.ComponentType<{ className?: string }>;
  options: SelectOption[];
  value?: SelectOption | string | number | null;
  onChange?: (option: SelectOption) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

const Select: React.FC<SelectProps> = ({
  selectLabel,
  labelIcon: LabelIcon,
  options,
  value,
  onChange,
  placeholder,
  className = "",
  disabled = false,
}) => {
  const currentValue =
    typeof value === "object" && value !== null
      ? value.value
      : value !== null && value !== undefined
      ? value
      : "";

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOption = options.find(
      (opt) => String(opt.value) === e.target.value
    );
    if (selectedOption && onChange) {
      onChange(selectedOption);
    }
  };

  return (
    <div className={clsx(styles.selectContainer, className)}>
      {selectLabel && (
        <label className={styles.selectLabel}>
          {LabelIcon && (
            <LabelIcon className="inline-block w-4 h-4 mr-2 align-middle" />
          )}
          {selectLabel}
        </label>
      )}
      <select
        value={currentValue}
        onChange={handleChange}
        className={clsx(styles.select, className)}
        disabled={disabled}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={String(option.value)} value={String(option.value)}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;
