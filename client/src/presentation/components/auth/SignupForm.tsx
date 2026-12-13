import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, AlertCircle } from "lucide-react";
import {
  AuthLayout,
  AuthInput,
  PasswordInput,
  PrimaryButton,
} from "./AuthComponents";
import { authService } from "../../../api.services/auth.service";
import { getErrorMessage, showToast } from "../../../libraries/toater";

export interface RegisterFormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

interface RegisterFormErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  acceptTerms?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const SignupForm: React.FC = () => {
  const [formData, setFormData] = useState<RegisterFormData>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });

  const navigate=useNavigate()
  const [errors, setErrors] = useState<RegisterFormErrors>({});

  const validateForm = (values: RegisterFormData): RegisterFormErrors => {
    const nextErrors: RegisterFormErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!values.password) {
      nextErrors.password = "Password is required.";
    } else if (values.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters long.";
    }

    if (!values.confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password.";
    } else if (values.password !== values.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    if (!values.acceptTerms) {
      nextErrors.acceptTerms = "You must accept the Terms and Conditions.";
    }

    return nextErrors;
  };


  const handleFieldChange = <K extends keyof RegisterFormData>(
    field: K,
    value: RegisterFormData[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
      acceptTerms: formData.acceptTerms,
    };

    try {
      const data = await authService.signup(payload);
      console.log("registration success full", data);
      showToast(data.message, "success");
      navigate('/login')
    } catch (error) {
      console.log(error);
      showToast(getErrorMessage(error), "error");
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start managing your links with ease."
      footer={
        <p>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#115E59] hover:text-[#0F524E] underline decoration-[#2DD4BF] decoration-2 underline-offset-4 transition-colors"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <AuthInput
          id="register-full-name"
          name="fullName"
          type="text"
          label="Full Name"
          placeholder="Aarav Sharma"
          autoComplete="name"
          value={formData.fullName}
          onChange={(e) => handleFieldChange("fullName", e.target.value)}
          error={errors.fullName}
          leftIcon={<User className="w-4 h-4" />}
          required
        />

        <AuthInput
          id="register-email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="you@company.com"
          autoComplete="email"
          value={formData.email}
          onChange={(e) => handleFieldChange("email", e.target.value)}
          error={errors.email}
          leftIcon={<Mail className="w-4 h-4" />}
          required
        />

        <PasswordInput
          id="register-password"
          name="password"
          label="Password"
          placeholder="Minimum 8 characters"
          autoComplete="new-password"
          value={formData.password}
          onChange={(e) => handleFieldChange("password", e.target.value)}
          error={errors.password}
          required
        />

        <PasswordInput
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirm Password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          value={formData.confirmPassword}
          onChange={(e) => handleFieldChange("confirmPassword", e.target.value)}
          error={errors.confirmPassword}
          required
        />

        {/* Terms & Conditions */}
        <div className="pt-1 space-y-1.5">
          <label
            htmlFor="register-terms"
            className="flex items-start gap-2.5 cursor-pointer select-none"
          >
            <input
              id="register-terms"
              name="acceptTerms"
              type="checkbox"
              checked={formData.acceptTerms}
              onChange={(e) =>
                handleFieldChange("acceptTerms", e.target.checked)
              }
              aria-invalid={Boolean(errors.acceptTerms)}
              aria-describedby={
                errors.acceptTerms ? "register-terms-error" : undefined
              }
              className="mt-0.5 h-4 w-4 rounded border-[#D1E7E3] text-[#115E59] accent-[#115E59] focus:ring-2 focus:ring-[#2DD4BF]/40 cursor-pointer"
            />
            <span className="text-xs sm:text-sm text-[#64748B] leading-snug">
              I agree to the{" "}
              <span className="font-medium text-[#134E4A] underline decoration-[#D1E7E3] underline-offset-2">
                Terms and Conditions
              </span>{" "}
              and{" "}
              <span className="font-medium text-[#134E4A] underline decoration-[#D1E7E3] underline-offset-2">
                Privacy Policy
              </span>
              .
            </span>
          </label>

          {errors.acceptTerms && (
            <p
              id="register-terms-error"
              role="alert"
              className="flex items-center gap-1.5 text-xs font-medium text-red-600"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.acceptTerms}</span>
            </p>
          )}
        </div>

        <div className="pt-2">
          <PrimaryButton type="submit">Create Account</PrimaryButton>
        </div>
      </form>
    </AuthLayout>
  );
};
