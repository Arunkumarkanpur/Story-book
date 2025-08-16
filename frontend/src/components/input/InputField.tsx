import React, { useState } from "react";
import { X, Eye, EyeOff, Loader2 } from "lucide-react"; // lucide-react icons (npm install lucide-react)
import clsx from "clsx";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
  loading?: boolean;
  onClear?: () => void;
  className?: string;
}

const variantClasses = {
  filled: "bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-blue-500",
  outlined: "border border-gray-400 focus:ring-2 focus:ring-blue-500",
  ghost: "border-b border-gray-400 focus:ring-0 focus:border-blue-500",
};

const sizeClasses = {
  sm: "px-2 py-1 text-sm rounded-md",
  md: "px-3 py-2 text-base rounded-md",
  lg: "px-4 py-3 text-lg rounded-lg",
};

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
  type = "text",
  loading,
  onClear,
  className,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = React.useId();

  const inputType =
    type === "password" && showPassword ? "text" : type;

  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-gray-700 dark:text-gray-200"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <input
          id={inputId}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          type={inputType}
          disabled={disabled}
          aria-invalid={invalid}
          aria-describedby={helperText || errorMessage ? `${inputId}-desc` : undefined}
          className={clsx(
            "w-full outline-none transition-all",
            variantClasses[variant],
            sizeClasses[size],
            disabled && "opacity-50 cursor-not-allowed",
            invalid && "border-red-500 focus:ring-red-500",
            className
          )}
        />

        {/* Loading Spinner */}
        {loading && (
          <Loader2 className="absolute right-2 animate-spin text-gray-400" size={18} />
        )}

        {/* Clear Button */}
        {onClear && value && !loading && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-2 text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>
        )}

        {/* Password Toggle */}
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-2 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>

      {/* Helper or Error Text */}
      {(helperText || errorMessage) && (
        <p
          id={`${inputId}-desc`}
          className={clsx(
            "text-xs mt-1",
            errorMessage ? "text-red-500" : "text-gray-500"
          )}
        >
          {errorMessage || helperText}
        </p>
      )}
    </div>
  );
};
