import React from "react";
import clsx from "clsx";
import styles from "./InputField.module.scss";
interface InputFieldProps {
  label?: string;
  labelIcon?: React.ComponentType<{ className?: string }>;
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
  maxLength?: number;
  min?: number;
  max?: number;
  isTextArea?: boolean;
  className?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
  disabled?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  labelIcon: LabelIcon,
  placeholder,
  value,
  onChange,
  onBlur,
  type = "text",
  required = false,
  maxLength,
  min,
  max,
  isTextArea = false,
  className = "",
  inputMode,
  disabled = false,
}) => {
  return (
    <div className={clsx(styles.inputFieldContainer, className)}>
      {label && (
        <label className={styles.inputFieldLabel}>
          {LabelIcon && (
            <LabelIcon className="inline-block w-4 h-4 mr-2 align-middle" />
          )}
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {isTextArea ? (
        <textarea
          value={value}
          onChange={onChange as any}
          onBlur={onBlur as any}
          placeholder={placeholder}
          maxLength={maxLength}
          className={clsx(styles.inputField, className)}
          rows={4}
          disabled={disabled}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          maxLength={maxLength}
          min={min}
          max={max}
          inputMode={inputMode}
          className={clsx(styles.inputField, className)}
          disabled={disabled}
        />
      )}
    </div>
  );
};

export default InputField;
