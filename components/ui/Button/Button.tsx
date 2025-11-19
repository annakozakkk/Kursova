import React from "react";
import clsx from "clsx";
import styles from "./Button.module.scss";

interface ButtonProps {
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "danger";
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  form?: string;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  type = "button",
  variant = "primary",
  onClick,
  disabled = false,
  className = "",
  form,
  children,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(styles.button, styles[variant], className, {
        [styles.disabled]: disabled,
      })}
      form={form}
    >
      {children}
    </button>
  );
};

export default Button;
