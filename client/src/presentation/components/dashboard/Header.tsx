import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Search, LogOut, X } from "lucide-react";
import { ThemeToggle } from "../Common";
import { useTheme } from "../../../context/ThemeContext";
import { getErrorMessage, showToast } from "../../../libraries/toater";
import { authService } from "../../../api.services/auth.service";
import { LogoutModal } from "../auth/LogoutConfirmationModal";
import type { StoredUser } from "../Layout";

interface HeaderProps {
  pageTitle: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenMobileMenu: () => void;
  user: StoredUser;
}

export const Header: React.FC<HeaderProps> = ({
  pageTitle,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  user,
}) => {
  const { tokens, isDark } = useTheme();
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      const data = await authService.logout();
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setLoading(false);
      navigate("/login");
      setShowLogout(false);
      showToast(data.message, "success");
    } catch (error) {
      setLoading(false);
      console.log(error);
      setShowLogout(false);
      showToast(getErrorMessage(error), "error");
    }
  };

  const initials = user.fullName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header
      style={{
        backgroundColor: tokens.cardBg,
        borderColor: tokens.border,
      }}
      className="sticky top-0 z-20 border-b px-4 sm:px-6 lg:px-8"
    >
      <div className="flex items-center justify-between gap-3 h-16">
        {/* Left: Mobile Drawer Button & Page Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            style={{
              borderColor: tokens.border,
              color: tokens.textMain,
            }}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>

          <h1
            style={{ color: tokens.textMain }}
            className="text-lg sm:text-xl font-bold tracking-tight truncate"
          >
            {pageTitle}
          </h1>
        </div>

        {/* Center/Right: Global Link Search (Desktop/Tablet) */}
        {/* <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search
              aria-hidden="true"
              style={{ color: tokens.textSecondary }}
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search links by URL, alias, or title..."
              aria-label="Search links"
              style={{
                backgroundColor: tokens.inputBg,
                borderColor: tokens.border,
                color: tokens.textMain,
              }}
              className="w-full h-10 pl-10 pr-8 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#2DD4BF]/35"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                style={{ color: tokens.textSecondary }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div> */}

        {/* Right Controls: Theme Toggle, User Profile & Logout */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <ThemeToggle />

          <div
            style={{ borderColor: tokens.border }}
            className="flex items-center gap-2.5 pl-2.5 sm:pl-3 border-l"
          >
            <div
              aria-hidden="true"
              style={{
                backgroundColor: isDark
                  ? "rgba(45, 212, 191, 0.16)"
                  : "#115E59",
                color: isDark ? "#5EEAD4" : "#FFFFFF",
              }}
              className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
            >
              {initials}
            </div>

            <div className="hidden sm:block text-left leading-tight">
              <p
                style={{ color: tokens.textMain }}
                className="text-sm font-semibold"
              >
                {user.fullName}
              </p>
              <p
                style={{ color: tokens.textSecondary }}
                className="text-xs truncate max-w-[150px]"
              >
                {user.email}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowLogout(true)}
              aria-label="Sign out"
              title="Sign out"
              style={{
                borderColor: tokens.border,
                color: tokens.textSecondary,
              }}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border hover:text-red-500 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Input Bar */}
      <div className="pb-3 md:hidden">
        <div className="relative w-full">
          <Search
            aria-hidden="true"
            style={{ color: tokens.textSecondary }}
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search links..."
            aria-label="Search links"
            style={{
              backgroundColor: tokens.inputBg,
              borderColor: tokens.border,
              color: tokens.textMain,
            }}
            className="w-full h-10 pl-10 pr-8 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#2DD4BF]/35"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              style={{ color: tokens.textSecondary }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
      {showLogout && (
        <LogoutModal
          isOpen={showLogout}
          isLoading={loading}
          onClose={() => setShowLogout(false)}
          onConfirm={handleLogout}
        />
      )}
    </header>
  );
};
