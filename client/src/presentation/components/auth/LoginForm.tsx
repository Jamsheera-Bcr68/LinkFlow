import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import {
  AuthLayout,
  AuthInput,
  PrimaryButton,
  PasswordInput,
} from "../auth/AuthComponents";
import { authService } from "../../../api.services/auth.service";
import { getErrorMessage, showToast } from "../../../libraries/toater";

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

type LoginFormErrors = Partial<Record<keyof LoginFormData, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const LoginForm: React.FC = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    rememberMe: false,
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState<LoginFormErrors>({});

  const validateForm = (values: LoginFormData): LoginFormErrors => {
    const nextErrors: LoginFormErrors = {};

    if (!values.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!values.password) {
      nextErrors.password = "Password is required.";
    }

    return nextErrors;
  };

  const handleFieldChange = <K extends keyof LoginFormData>(
    field: K,
    value: LoginFormData[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (field === "email" || field === "password") {
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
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
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
    };

    try {
      const data = await authService.login(payload);
      console.log("login success full", data);
      const token = data.data.accessToken;
      console.log(token);
      if (data.data.user) {
        localStorage.setItem("user", JSON.stringify(data.data.user));
      }
      localStorage.setItem("token", token);
      navigate("/");
      showToast(data.message, "success");
    } catch (error) {
      console.log(error);
      showToast(getErrorMessage(error), "error");
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue managing your links."
      footer={
        <p>
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-[#115E59] hover:text-[#0F524E] underline decoration-[#2DD4BF] decoration-2 underline-offset-4 transition-colors"
          >
            Create one
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <AuthInput
          id="login-email"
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
          id="login-password"
          name="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={formData.password}
          onChange={(e) => handleFieldChange("password", e.target.value)}
          error={errors.password}
          required
        />

        {/* Remember Me & Forgot Password Row */}
        {/* <div className="flex items-center justify-between gap-2 pt-0.5">
          <label
            htmlFor="login-remember-me"
            className="inline-flex items-center gap-2 cursor-pointer select-none"
          >
            <input
              id="login-remember-me"
              name="rememberMe"
              type="checkbox"
              checked={formData.rememberMe}
              onChange={(e) =>
                handleFieldChange('rememberMe', e.target.checked)
              }
              className="h-4 w-4 rounded border-[#D1E7E3] text-[#115E59] accent-[#115E59] focus:ring-2 focus:ring-[#2DD4BF]/40 cursor-pointer"
            />
            <span className="text-xs sm:text-sm text-[#64748B]">
              Remember me
            </span>
          </label>

          <a
            href="#forgot-password"
            onClick={(e) => e.preventDefault()}
            className="text-xs sm:text-sm font-medium text-[#115E59] hover:text-[#0F524E] transition-colors"
          >
            Forgot password?
          </a>
        </div>  */}

        <div className="pt-2">
          <PrimaryButton type="submit">Sign In</PrimaryButton>
        </div>
      </form>
    </AuthLayout>
  );
};
