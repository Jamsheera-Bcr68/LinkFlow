import React, { useEffect } from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { useTheme } from "../../../context/ThemeContext";

interface DeleteLinkModalProps {
  isOpen: boolean;
  shortUrl?: string;
  originalUrl?: string;
  isDeleting?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export const DeleteLinkModal: React.FC<DeleteLinkModalProps> = ({
  isOpen,
  shortUrl,
  originalUrl,
  isDeleting = false,
  onConfirm,
  onClose,
}) => {
  const { tokens, isDark } = useTheme();

  // Close on Escape key (unless deletion is currently running)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isDeleting) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isDeleting, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-link-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => {
          if (!isDeleting) onClose();
        }}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Card */}
      <div
        style={{
          backgroundColor: tokens.cardBg,
          borderColor: tokens.border,
          color: tokens.textMain,
        }}
        className="relative z-10 w-full max-w-md rounded-2xl border p-5 sm:p-6 shadow-xl space-y-4"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              style={{
                backgroundColor: isDark
                  ? "rgba(239, 68, 68, 0.15)"
                  : "rgba(239, 68, 68, 0.1)",
              }}
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-red-500"
            >
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3
                id="delete-link-title"
                className="text-base sm:text-lg font-bold leading-snug"
              >
                Delete Short Link?
              </h3>
              <p
                style={{ color: tokens.textSecondary }}
                className="text-xs sm:text-sm mt-0.5"
              >
                This action cannot be undone.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isDeleting}
            onClick={onClose}
            aria-label="Close modal"
            style={{ color: tokens.textSecondary }}
            className="p-1.5 rounded-lg transition-opacity hover:opacity-80 disabled:opacity-40 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Target Link Preview */}
        {(shortUrl || originalUrl) && (
          <div
            style={{
              backgroundColor: isDark
                ? "rgba(255, 255, 255, 0.03)"
                : "rgba(15, 23, 42, 0.03)",
              borderColor: tokens.border,
            }}
            className="rounded-xl border px-3.5 py-2.5 text-xs space-y-1"
          >
            {shortUrl && (
              <p
                style={{ color: isDark ? "#5EEAD4" : "#115E59" }}
                className="font-semibold truncate"
              >
                {shortUrl}
              </p>
            )}
            {originalUrl && (
              <p
                style={{ color: tokens.textSecondary }}
                className="truncate"
              >
                {originalUrl}
              </p>
            )}
          </div>
        )}

        <p
          style={{ color: tokens.textSecondary }}
          className="text-xs sm:text-sm leading-relaxed"
        >
          Anyone visiting this short link will no longer be redirected, and its
          click history will be permanently removed.
        </p>

        {/* Actions: stacked on mobile, inline on sm+ */}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
          <button
            type="button"
            disabled={isDeleting}
            onClick={onClose}
            style={{
              backgroundColor: tokens.cardBg,
              borderColor: tokens.border,
              color: tokens.textMain,
            }}
            className="w-full sm:w-auto rounded-xl border px-4 py-2 text-xs sm:text-sm font-medium transition-opacity hover:opacity-80 disabled:opacity-40 cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isDeleting}
            onClick={onConfirm}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>{isDeleting ? "Deleting..." : "Delete Link"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};