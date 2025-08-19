import React, { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";

const classNames = (...classes) => classes.filter(Boolean).join(" ");

interface InputFieldProps {
  id: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password" | "email" | "number";
  clearable?: boolean;
  onClear?: () => void;
  className?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  id,
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
  onClear,
  className = "",
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isInvalid = invalid || !!errorMessage;

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm rounded-md",
    md: "px-4 py-2 text-base rounded-lg",
    lg: "px-5 py-2.5 text-lg rounded-xl",
  };

  const variantClasses = {
    filled: `bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:bg-white dark:focus:bg-gray-800`,
    outlined: `bg-transparent border-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400`,
    ghost: `bg-transparent border-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-700 focus:bg-gray-100 dark:focus:bg-gray-700`,
  };

  const stateClasses = {
    disabled: "opacity-50 cursor-not-allowed bg-gray-100 dark:bg-gray-800",
    invalid:
      "border-red-500 dark:border-red-400 focus:border-red-500 dark:focus:border-red-400 text-red-600 dark:text-red-400 placeholder-red-400 dark:placeholder-red-500",
    loading: "pr-10",
  };

  const baseInputClasses =
    "w-full transition-all duration-200 ease-in-out focus:outline-none focus:ring-0";

  const inputClassName = classNames(
    baseInputClasses,
    sizeClasses[size],
    variantClasses[variant],
    isInvalid && stateClasses.invalid,
    disabled && stateClasses.disabled,
    loading && stateClasses.loading,
    className
  );

  const togglePasswordVisibility = () => {
    if (!disabled) {
      setShowPassword(!showPassword);
    }
  };

  const handleClear = () => {
    if (onClear && !disabled) {
      onClear();
    }
  };

  return (
    <div className="w-full font-sans">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          type={type === "password" && showPassword ? "text" : type}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={isInvalid}
          aria-describedby={
            errorMessage
              ? `${id}-error`
              : helperText
              ? `${id}-helper`
              : undefined
          }
          className={inputClassName}
          // FIX: Conditionally apply `value` for controlled components or `defaultValue` for uncontrolled ones.
          {...(onChange !== undefined
            ? { value: value ?? "" }
            : { defaultValue: value })}
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 dark:text-gray-500">
          {loading && (
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          )}
          {clearable && value && !loading && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className="focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full p-0.5"
            >
              <X size={size === "sm" ? 16 : size === "md" ? 18 : 20} />
            </button>
          )}
          {type === "password" && !loading && (
            <button
              type="button"
              onClick={togglePasswordVisibility}
              disabled={disabled}
              className="ml-2 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full p-0.5"
            >
              {showPassword ? (
                <EyeOff size={size === "sm" ? 16 : size === "md" ? 18 : 20} />
              ) : (
                <Eye size={size === "sm" ? 16 : size === "md" ? 18 : 20} />
              )}
            </button>
          )}
        </div>
      </div>
      {isInvalid && errorMessage ? (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-sm text-red-600 dark:text-red-400"
        >
          {errorMessage}
        </p>
      ) : helperText ? (
        <p
          id={`${id}-helper`}
          className="mt-1.5 text-sm text-gray-500 dark:text-gray-400"
        >
          {helperText}
        </p>
      ) : null}
    </div>
  );
};

export default InputField;
