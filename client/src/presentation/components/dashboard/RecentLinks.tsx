import React, { useEffect, useState } from "react";
import {
  Copy,
  Check,
 
  ArrowUpDown,
  ExternalLink,
  Search,
  Trash,
} from "lucide-react";
import type { SortOrder, ShortUrlRecord } from "../../../types/url.types";

import { useTheme } from "../../../context/ThemeContext";

import { EmptyState } from "./EmptyState";
import { LinkCard } from "./LinkCard";
import { DeleteLinkModal } from "./DeleteConfirmationModal";
import { getErrorMessage, showToast } from "../../../libraries/toater";
import { linkService } from "../../../api.services/link.service";

interface RecentLinksProps {
  updateLinks: React.Dispatch<React.SetStateAction<ShortUrlRecord[]>>;
  totalDocs: number;
  links: ShortUrlRecord[];
  totalUnfilteredCount: number;
  isLoading: boolean;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortOrder: SortOrder;
  onToggleSortOrder: () => void;
  onCopySuccess: (shortUrl: string) => void;
  onCreateFirstLink: () => void;
  currentCount: number;
  onSelectLinkDetails: (record: ShortUrlRecord) => void;
}

function formatCreationDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(isoDate));
}

export const RecentLinks: React.FC<RecentLinksProps> = ({
  updateLinks,
  links,
  totalUnfilteredCount,
  isLoading,
  searchQuery,
  onSearchChange,
  sortOrder,
  onToggleSortOrder,
  onCopySuccess,
  onCreateFirstLink,
  onSelectLinkDetails,
  totalDocs,
  currentCount,
}) => {
  const { tokens, isDark } = useTheme();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState(searchQuery);
  const [selected, setSelected] = useState<string | null>(null);
  const handleCopy = async (record: ShortUrlRecord) => {
    try {
      await navigator.clipboard.writeText(record.shortUrl);
    } catch {
      // Fallback toast still fires
    }
    setCopiedId(record.id);
    onCopySuccess(record.shortUrl);
    setTimeout(() => {
      setCopiedId((current) => (current === record.id ? null : current));
    }, 2000);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputValue !== searchQuery) onSearchChange(inputValue);
    }, 400);
    return () => clearTimeout(timer);
  }, [inputValue]);

  const handleDelete = async () => {
    if (!selected) return;
    try {
      const data = await linkService.deleteLink(selected);
      console.log('data,',data);
      
      setSelected(null);
      setShowDeleteModal(false);
      updateLinks(links.filter((l) => l.id !== selected));
      showToast(data.message, "success");
    } catch (error) {
      console.log(error);
      showToast(getErrorMessage(error), "error");
    }
  };

  // if (isLoading) {
  //   return <RecentLinksSkeleton />;
  // }

  return (
    <section aria-labelledby="recent-links-heading" className="space-y-4">
      {/* Section Toolbar */}
      <div
        style={{
          backgroundColor: tokens.cardBg,
          borderColor: tokens.border,
        }}
        className="rounded-2xl border p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div>
          <h3
            id="recent-links-heading"
            style={{ color: tokens.textMain }}
            className="text-base sm:text-lg font-bold"
          >
            Recent Links
          </h3>
          <p
            style={{ color: tokens.textSecondary }}
            className="text-xs sm:text-sm"
          >
            Showing {currentCount} of {totalDocs} shortened URLs
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Inline Filter Input */}
          <div className="relative flex-1 sm:flex-initial sm:w-56">
            <Search
              aria-hidden="true"
              style={{ color: tokens.textSecondary }}
              className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Filter links..."
              aria-label="Filter recent links"
              style={{
                backgroundColor: tokens.inputBg,
                borderColor: tokens.border,
                color: tokens.textMain,
              }}
              className="w-full h-9 pl-8 pr-3 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2DD4BF]/35"
            />
          </div>

          {/* Sort by Creation Date Button */}
          <button
            type="button"
            onClick={onToggleSortOrder}
            style={{
              backgroundColor: tokens.inputBg,
              borderColor: tokens.border,
              color: tokens.textMain,
            }}
            className="h-9 inline-flex items-center gap-1.5 px-3 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer shrink-0"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>
              Date: {sortOrder === "newest" ? "Newest first" : "Oldest first"}
            </span>
          </button>
        </div>
      </div>

      {/* Empty States */}
      {totalUnfilteredCount === 0 ? (
        <EmptyState variant="no-links" onAction={onCreateFirstLink} />
      ) : links.length === 0 ? (
        <EmptyState
          variant="no-search-results"
          searchQuery={searchQuery}
          onAction={() => onSearchChange("")}
        />
      ) : (
        <>
          {/* Desktop Table View (md and above) */}
          <div
            style={{
              backgroundColor: tokens.cardBg,
              borderColor: tokens.border,
            }}
            className="hidden md:block rounded-2xl border overflow-hidden shadow-xs"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr
                    style={{
                      backgroundColor: tokens.tableHeaderBg,
                      borderColor: tokens.border,
                      color: tokens.textSecondary,
                    }}
                    className="border-b text-xs font-semibold uppercase tracking-wider"
                  >
                    <th scope="col" className="py-3.5 px-6">
                      Shortened URL
                    </th>
                    <th scope="col" className="py-3.5 px-4">
                      Original URL
                    </th>
                    <th scope="col" className="py-3.5 px-4">
                      Created
                    </th>
                    <th scope="col" className="py-3.5 px-4">
                      Clicks
                    </th>
                    <th scope="col" className="py-3.5 px-4">
                      Status
                    </th>
                    <th scope="col" className="py-3.5 px-6 text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody
                  className="divide-y text-sm"
                  style={{ borderColor: tokens.border }}
                >
                  {links.map((record) => {
                    const isActive = record.status === "active";
                    const isCopied = copiedId === record.id;

                    return (
                      <tr
                        key={record.id}
                        style={{ borderColor: tokens.border }}
                        className="transition-colors"
                      >
                        {/* Shortened URL */}
                        <td className="py-4 px-6 whitespace-nowrap">
                          <a
                            href={record.originalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: isDark ? "#5EEAD4" : "#115E59",
                            }}
                            className="inline-flex items-center gap-1.5 font-semibold hover:underline"
                          >
                            <span>
                              {record.shortUrl.replace(/^https?:\/\//, "")}
                            </span>
                            <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                          </a>
                        </td>

                        {/* Original URL */}
                        <td className="py-4 px-4 max-w-[260px] lg:max-w-[340px]">
                          <p
                            title={record.originalUrl}
                            style={{ color: tokens.textSecondary }}
                            className="truncate text-xs sm:text-sm"
                          >
                            {record.originalUrl}
                          </p>
                        </td>

                        {/* Creation Date */}
                        <td
                          style={{ color: tokens.textSecondary }}
                          className="py-4 px-4 whitespace-nowrap text-xs sm:text-sm"
                        >
                          {formatCreationDate(record.createdAt)}
                        </td>

                        {/* Click Count */}
                        <td
                          style={{ color: tokens.textMain }}
                          className="py-4 px-4 whitespace-nowrap font-semibold"
                        >
                          {record.clicks.toLocaleString()}
                        </td>

                        {/* Status Badge */}
                        <td className="py-4 px-4 whitespace-nowrap">
                          <span
                            style={{
                              backgroundColor: isActive
                                ? tokens.accentSoftBg
                                : isDark
                                  ? "rgba(148, 163, 184, 0.14)"
                                  : "rgba(100, 116, 139, 0.12)",
                              color: isActive
                                ? isDark
                                  ? "#5EEAD4"
                                  : "#115E59"
                                : tokens.textSecondary,
                            }}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold capitalize"
                          >
                            <span
                              style={{
                                backgroundColor: isActive
                                  ? "#2DD4BF"
                                  : "#94A3B8",
                              }}
                              className="w-1.5 h-1.5 rounded-full"
                            />
                            {record.status}
                          </span>
                        </td>

                        {/* Actions: Copy & Details */}
                        <td className="py-4 px-6 whitespace-nowrap text-right">
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleCopy(record)}
                              aria-label={`Copy ${record.shortUrl}`}
                              style={{
                                backgroundColor: tokens.accentSoftBg,
                                color: isDark ? "#5EEAD4" : "#115E59",
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-opacity hover:opacity-85 cursor-pointer"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setShowDeleteModal(true);
                                setSelected(record.id);
                              }}
                              aria-label={`View details for ${record.shortUrl}`}
                              style={{
                                borderColor: tokens.border,
                                color: tokens.textMain,
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors hover:opacity-80 cursor-pointer"
                            >
                              <Trash className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card Stack (below md) */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {links.map((record) => (
              <LinkCard
                key={record.id}
                record={record}
                formattedDate={formatCreationDate(record.createdAt)}
                onCopy={() => handleCopy(record)}
                onViewDetails={onSelectLinkDetails}
              />
            ))}
          </div>
        </>
      )}
      <DeleteLinkModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelected(null);
        }}
        onConfirm={handleDelete}
      />
    </section>
  );
};
