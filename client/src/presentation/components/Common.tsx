import React from "react";
import { Loader2, AlertCircle, Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { type ToastMessage } from "../../types/url.types";

export type ButtonVariant = "primary" | "secondary" | "ghost";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  isLoading = false,
  leftIcon,
  children,
  disabled,
  className = "",
  style,
  type = "button",
  ...rest
}) => {
  const { tokens, isDark } = useTheme();
  const [isHovered, setIsHovered] = React.useState(false);

  const getVariantStyles = (): React.CSSProperties => {
    if (variant === "primary") {
      return {
        backgroundColor: isHovered ? tokens.primaryHover : tokens.primary,
        color: tokens.primaryText,
        borderColor: "transparent",
      };
    }

    if (variant === "secondary") {
      return {
        backgroundColor: isHovered ? tokens.rowHoverBg : tokens.cardBg,
        color: tokens.textMain,
        borderColor: tokens.border,
      };
    }

    return {
      backgroundColor: isHovered ? tokens.rowHoverBg : "transparent",
      color: tokens.textSecondary,
      borderColor: "transparent",
    };
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ ...getVariantStyles(), ...style }}
      className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border text-sm font-semibold transition-colors focus:outline-none focus:ring-2 ${
        isDark ? "focus:ring-[#5EEAD4]/50" : "focus:ring-[#2DD4BF]/50"
      } disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer ${className}`}
      {...rest}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
    </button>
  );
};

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  id,
  label,
  error,
  leftIcon,
  rightSlot,
  className = "",
  style,
  ...rest
}) => {
  const { tokens, isDark } = useTheme();
  const hasError = Boolean(error);

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          style={{ color: tokens.textMain }}
          className="block text-sm font-medium"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {leftIcon && (
          <div
            aria-hidden="true"
            style={{ color: tokens.textSecondary }}
            className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5"
          >
            {leftIcon}
          </div>
        )}

        <input
          id={id}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : undefined}
          style={{
            backgroundColor: tokens.inputBg,
            color: tokens.textMain,
            borderColor: hasError ? "#EF4444" : tokens.border,
            ...style,
          }}
          className={`block w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-sm transition-colors focus:outline-none focus:ring-2 ${
            leftIcon ? "pl-10" : ""
          } ${rightSlot ? "pr-11" : ""} ${
            hasError
              ? "focus:ring-red-500/25"
              : isDark
                ? "focus:border-[#2DD4BF] focus:ring-[#2DD4BF]/25"
                : "focus:border-[#115E59] focus:ring-[#2DD4BF]/35"
          } ${className}`}
          {...rest}
        />

        {rightSlot && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">
            {rightSlot}
          </div>
        )}
      </div>

      {hasError && (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-red-500"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

export const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme, tokens } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        backgroundColor: tokens.cardBg,
        borderColor: tokens.border,
        color: tokens.textMain,
      }}
      className="inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#2DD4BF]/40 cursor-pointer shrink-0"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-[#5EEAD4]" />
      ) : (
        <Moon className="w-4 h-4 text-[#115E59]" />
      )}
    </button>
  );
};

import { CheckCircle2, X } from "lucide-react";

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  const { tokens, isDark } = useTheme();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100%-2.5rem)]"
    >
      <div
        style={{
          backgroundColor: tokens.cardBg,
          borderColor: isDark ? "#2DD4BF" : "#115E59",
          color: tokens.textMain,
        }}
        className="flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg"
      >
        <CheckCircle2
          style={{ color: isDark ? "#2DD4BF" : "#115E59" }}
          className="w-5 h-5 shrink-0 mt-0.5"
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold">{toast.title}</p>
          {toast.description && (
            <p
              style={{ color: tokens.textSecondary }}
              className="text-xs mt-0.5 truncate"
            >
              {toast.description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          style={{ color: tokens.textSecondary }}
          className="p-1 rounded-lg hover:opacity-80 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
