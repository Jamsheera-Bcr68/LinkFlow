import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LogoutModal } from "../auth/LogoutConfirmationModal";
import {
  Link2,
  LayoutDashboard,
  Link as LinkIcon,
  BarChart3,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import { useTheme } from "../../../context/ThemeContext";
import { authService } from "../../../api.services/auth.service";
import { getErrorMessage, showToast } from "../../../libraries/toater";

interface SidebarProps {
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    to: "/",
    icon: <LayoutDashboard className="w-4 h-4" />,
    end: true,
  },
  {
    label: "My Links",
    to: "/links",
    icon: <LinkIcon className="w-4 h-4" />,
  },
  {
    label: "Analytics",
    to: "/analytics",
    icon: <BarChart3 className="w-4 h-4" />,
  },
  {
    label: "Settings",
    to: "/settings",
    icon: <Settings className="w-4 h-4" />,
  },
];

export const Sidebar: React.FC<SidebarProps> = ({
  isMobileOpen,
  onCloseMobile,
}) => {
  const { tokens, isDark } = useTheme();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState<boolean>(false);

  const handleLogout = async () => {
    try {
      const data = await authService.logout();
      localStorage.removeItem("token");

      navigate("/login");
      setShowModal(false);
      showToast(data.message, "success");
    } catch (error) {
      console.log(error);
      setShowModal(false);
      showToast(getErrorMessage(error), "error");
    }
  };

  const renderSidebarContent = (showCloseButton: boolean) => (
    <div
      style={{
        backgroundColor: tokens.cardBg,
        borderColor: tokens.border,
      }}
      className="flex flex-col h-full w-64 border-r select-none"
    >
      {/* Brand Header */}
      <div
        style={{ borderColor: tokens.border }}
        className="flex items-center justify-between h-16 px-5 border-b shrink-0"
      >
        <NavLink
          to="/dashboard"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 focus:outline-none"
        >
          <div
            style={{
              backgroundColor: isDark ? "rgba(45, 212, 191, 0.15)" : "#115E59",
            }}
            className="w-9 h-9 rounded-xl flex items-center justify-center"
          >
            <Link2 className="w-5 h-5 text-[#2DD4BF]" />
          </div>
          <span
            style={{ color: tokens.textMain }}
            className="text-lg font-bold tracking-tight"
          >
            LinkFlow
          </span>
        </NavLink>

        {showCloseButton && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            style={{ color: tokens.textSecondary }}
            className="p-2 rounded-lg lg:hidden cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Main Navigation */}
      <nav
        aria-label="Main navigation"
        className="flex-1 px-3 py-5 space-y-1.5"
      >
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onCloseMobile}
            style={({ isActive }) => ({
              backgroundColor: isActive
                ? isDark
                  ? "rgba(45, 212, 191, 0.14)"
                  : "rgba(45, 212, 191, 0.18)"
                : "transparent",
              color: isActive
                ? isDark
                  ? "#5EEAD4"
                  : "#115E59"
                : tokens.textSecondary,
              borderColor: isActive
                ? isDark
                  ? "rgba(45, 212, 191, 0.35)"
                  : "rgba(17, 94, 89, 0.2)"
                : "transparent",
            })}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-colors"
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Logout Action */}
      <div
        style={{ borderColor: tokens.border }}
        className="p-3 border-t shrink-0"
      >
        <button
          type="button"
          onClick={()=>setShowModal(true)} 
          style={{ color: tokens.textSecondary }}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors hover:text-red-500 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0">
        <div className="fixed inset-y-0 left-0 z-30 w-64">
          {renderSidebarContent(false)}
        </div>
        {showModal && (
        <LogoutModal
          isOpen={showModal}
          onConfirm={handleLogout}
          onClose={() => setShowModal(false)}
        />
      )}
      </aside>

      {/* Mobile Slide-Out Navigation Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            aria-hidden="true"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
          />
          <div className="relative z-10 flex max-w-xs w-64">
            {renderSidebarContent(true)}
          </div>
        </div>
      )}
      
    </>
  );
};
