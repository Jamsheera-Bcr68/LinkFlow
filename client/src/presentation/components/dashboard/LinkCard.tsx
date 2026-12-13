import React, { useState } from 'react';
import {
  Copy,
  Check,
  Eye,
  Calendar,
  MousePointerClick,
  ExternalLink,
} from 'lucide-react';
import { type ShortUrlRecord } from '../../../types/url.types';
import { useTheme } from '../../../context/ThemeContext';

interface LinkCardProps {
  record: ShortUrlRecord;
  formattedDate: string;
  onCopy: (shortUrl: string) => void;
  onViewDetails: (record: ShortUrlRecord) => void;
}

export const LinkCard: React.FC<LinkCardProps> = ({
  record,
  formattedDate,
  onCopy,
  onViewDetails,
}) => {
  const { tokens, isDark } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopyClick = () => {
    onCopy(record.shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isActive = record.status === 'active';

  return (
    <article
      style={{
        backgroundColor: tokens.cardBg,
        borderColor: tokens.border,
      }}
      className="rounded-2xl border p-4 space-y-3 shadow-xs"
    >
      {/* Top Row: Short URL & Status */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <a
            href={record.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: isDark ? '#5EEAD4' : '#115E59' }}
            className="inline-flex items-center gap-1.5 text-sm font-bold hover:underline truncate max-w-full"
          >
            <span className="truncate">{record.shortUrl.replace(/^https?:\/\//, '')}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
          <p
            style={{ color: tokens.textSecondary }}
            className="text-xs truncate mt-0.5"
          >
            {record.originalUrl}
          </p>
        </div>

        <span
          style={{
            backgroundColor: isActive
              ? tokens.accentSoftBg
              : isDark
              ? 'rgba(148, 163, 184, 0.14)'
              : 'rgba(100, 116, 139, 0.12)',
            color: isActive
              ? isDark
                ? '#5EEAD4'
                : '#115E59'
              : tokens.textSecondary,
          }}
          className="px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize shrink-0"
        >
          {record.status}
        </span>
      </div>

      {/* Metadata Row */}
      <div
        style={{ color: tokens.textSecondary }}
        className="flex items-center gap-4 text-xs"
      >
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          {formattedDate}
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium">
          <MousePointerClick className="w-3.5 h-3.5" />
          {record.clicks.toLocaleString()} clicks
        </span>
      </div>

      {/* Action Buttons */}
      <div
        style={{ borderColor: tokens.border }}
        className="pt-3 border-t flex items-center gap-2"
      >
        <button
          type="button"
          onClick={handleCopyClick}
          style={{
            backgroundColor: tokens.accentSoftBg,
            color: isDark ? '#5EEAD4' : '#115E59',
          }}
          className="flex-1 min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Link</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onViewDetails(record)}
          style={{
            borderColor: tokens.border,
            color: tokens.textMain,
          }}
          className="min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Details</span>
        </button>
      </div>
    </article>
  );
};