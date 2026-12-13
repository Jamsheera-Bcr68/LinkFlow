import { useEffect } from "react";
import { useTheme } from "../../../context/ThemeContext";

interface LogoutModalProps {
  isOpen: boolean;
  isLoading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function LogoutModal({
  isOpen,
  isLoading = false,
  onClose,
  onConfirm,
}: LogoutModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isLoading) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isLoading, onClose]);
  const { tokens, isDark } = useTheme();
  if (!isOpen) return null;
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm transition-colors ${
        isDark ? "bg-black/50" : "bg-slate-900/40"
      }`}
      onClick={() => !isLoading && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-modal-title"
    >
      <div
        className={`w-full max-w-sm rounded-2xl border p-6 shadow-xl transition-colors ${
          isDark
            ? "border-slate-800 bg-slate-750 text-slate-100"
            : "border-slate-200 bg-white text-slate-900"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="logout-modal-title" className="text-lg font-semibold">
            Log out of LinkFlow?
          </h2>
        </div>

        <p
          className={`mt-2 text-sm ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          You will need to sign in again to access your dashboard and manage
          your short links.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
              isDark
                ? "border-slate-700 bg-transparent text-slate-200 hover:bg-slate-800"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className={`rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors disabled:opacity-50 ${
              isDark
                ? "bg-red-500 hover:bg-red-600"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {isLoading ? "Logging out..." : "Log out"}
          </button>
        </div>
      </div>
    </div>
  );
}
