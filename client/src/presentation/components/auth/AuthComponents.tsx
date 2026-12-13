import React, { useState } from "react";
import {
  Link2,
  BarChart3,
  ShieldCheck,
  ArrowUpRight,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  title,
  subtitle,
  children,
  footer,
}) => {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F0FDFA] text-[#134E4A] flex flex-col lg:flex-row">
      {/* Left Branding Panel — Visible on Desktop */}
      <aside
        aria-label="LinkFlow platform overview"
        className="hidden lg:flex lg:w-1/2 xl:w-[48%] bg-[#115E59] text-white p-12 xl:p-16 flex-col justify-between relative overflow-hidden"
      >
        {/* Subtle geometric accent */}
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full border border-[#2DD4BF]/20 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-12 -right-12 w-72 h-72 rounded-full border border-[#2DD4BF]/15 pointer-events-none"
        />

        {/* Brand Wordmark */}
        <div className="flex items-center gap-3 z-10">
          <div className="w-10 h-10 rounded-xl bg-[#2DD4BF]/15 border border-[#2DD4BF]/40 flex items-center justify-center">
            <Link2 className="w-5 h-5 text-[#2DD4BF]" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            LinkFlow
          </span>
        </div>

        {/* Center Value Proposition & Minimal Link Illustration */}
        <div className="max-w-md space-y-8 z-10 my-auto">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#2DD4BF]/15 text-[#2DD4BF] border border-[#2DD4BF]/30">
              Smart URL Management
            </span>
            <h2 className="text-3xl xl:text-4xl font-semibold tracking-tight leading-tight text-white">
              Shorten, brand, and track every link in one place.
            </h2>
            <p className="text-teal-100/80 text-base leading-relaxed">
              Turn long, complex URLs into clean, memorable links built for
              modern teams and high-converting campaigns.
            </p>
          </div>

          {/* Tasteful UI Preview Card */}
          <div className="rounded-2xl bg-[#0F524E] border border-[#2DD4BF]/25 p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between text-xs text-teal-200/75">
              <span>Active Short Link</span>
              <span className="inline-flex items-center gap-1 text-[#2DD4BF] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]" />
                Live
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 bg-[#115E59] border border-[#2DD4BF]/20 rounded-xl px-4 py-3">
              <div className="truncate">
                <p className="text-sm font-semibold text-white flex items-center gap-1.5">
                  lkflw.io/launch-26
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#2DD4BF]" />
                </p>
                <p className="text-xs text-teal-200/60 truncate mt-0.5">
                  https://app.example.com/campaigns/q4-product-release
                </p>
              </div>
              <span className="shrink-0 text-xs font-medium px-2.5 py-1 rounded-md bg-[#2DD4BF]/15 text-[#2DD4BF]">
                2,480 clicks
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2.5 text-xs text-teal-100/90">
                <BarChart3 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span>Real-time click analytics</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-teal-100/90">
                <ShieldCheck className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                <span>Custom aliases & HTTPS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <p className="text-xs text-teal-200/60 z-10">
          &copy; {new Date().getFullYear()} LinkFlow. Built for fast, reliable
          redirects.
        </p>
      </aside>

      {/* Right Form Container */}
      <main className="flex-1 flex flex-col justify-center items-center px-4 py-8 sm:px-8 lg:px-12">
        <div className="w-full max-w-[440px]">
          {/* Mobile / Tablet Brand Header */}
          <div className="flex lg:hidden items-center justify-center gap-2.5 mb-8">
            <div className="w-9 h-9 rounded-xl bg-[#115E59] flex items-center justify-center shadow-sm">
              <Link2 className="w-5 h-5 text-[#2DD4BF]" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#134E4A]">
              LinkFlow
            </span>
          </div>

          {/* Auth Card */}
          <div className="bg-[#FFFFFF] border border-[#D1E7E3] rounded-2xl shadow-sm p-6 sm:p-8">
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-[#134E4A]">
                {title}
              </h1>
              <p className="mt-1.5 text-sm text-[#64748B]">{subtitle}</p>
            </div>

            {children}
          </div>

          {/* Footer Navigation Link */}
          <div className="mt-6 text-center text-sm text-[#64748B]">
            {footer}
          </div>
        </div>
      </main>
    </div>
  );
};

export interface AuthInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "className"
> {
  id: string;
  label: string;
  error?: string;
  leftIcon?: React.ReactNode;
}

export const AuthInput: React.FC<AuthInputProps> = ({
  id,
  label,
  error,
  leftIcon,
  ...inputProps
}) => {
  const hasError = Boolean(error);

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[#134E4A]">
        {label}
      </label>

      <div className="relative">
        {leftIcon && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#64748B]"
          >
            {leftIcon}
          </div>
        )}

        <input
          id={id}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : undefined}
          className={`block w-full min-h-[44px] rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#134E4A] placeholder:text-[#64748B]/60 transition-colors focus:outline-none focus:ring-2 ${
            leftIcon ? "pl-10" : ""
          } ${
            hasError
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-[#D1E7E3] focus:border-[#115E59] focus:ring-[#2DD4BF]/30"
          }`}
          {...inputProps}
        />
      </div>

      {hasError && (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-red-600 mt-1"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

import { Eye, EyeOff, Lock } from "lucide-react";

export interface PasswordInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "className"
> {
  id: string;
  label: string;
  error?: string;
}

export const PasswordInput: React.FC<PasswordInputProps> = ({
  id,
  label,
  error,
  ...inputProps
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const hasError = Boolean(error);

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[#134E4A]">
        {label}
      </label>

      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#64748B]"
        >
          <Lock className="w-4 h-4" />
        </div>

        <input
          id={id}
          type={isVisible ? "text" : "password"}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : undefined}
          className={`block w-full min-h-[44px] rounded-xl border bg-white pl-10 pr-11 py-2.5 text-sm text-[#134E4A] placeholder:text-[#64748B]/60 transition-colors focus:outline-none focus:ring-2 ${
            hasError
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-[#D1E7E3] focus:border-[#115E59] focus:ring-[#2DD4BF]/30"
          }`}
          {...inputProps}
        />

        <button
          type="button"
          onClick={() => setIsVisible((prev) => !prev)}
          aria-label={isVisible ? "Hide password" : "Show password"}
          aria-pressed={isVisible}
          className="absolute inset-y-0 right-0 flex items-center justify-center w-11 text-[#64748B] hover:text-[#134E4A] focus:outline-none focus:text-[#115E59] rounded-r-xl transition-colors"
        >
          {isVisible ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
        </button>
      </div>

      {hasError && (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-red-600 mt-1"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

export interface PrimaryButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "className"
> {
  children: React.ReactNode;
  isLoading?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  children,
  isLoading = false,
  disabled,
  type = "submit",
  ...buttonProps
}) => {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#115E59] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0F524E] focus:outline-none focus:ring-2 focus:ring-[#2DD4BF] focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      {...buttonProps}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
      <span>{children}</span>
    </button>
  );
};
