import React, { useState, useRef } from "react";
import {
  Link2,
  Copy,
  Check,
  RotateCcw,
  ExternalLink,
  Scissors,
} from "lucide-react";
import { type ShortUrlRecord } from "../../../types/url.types";
import { useTheme } from "../../../context/ThemeContext";
import { Input, Button } from "../Common";
import { getErrorMessage, showToast } from "../../../libraries/toater";

interface UrlShortenerFormProps {
  onCreateShortUrl: (originalUrl: string) => Promise<ShortUrlRecord>;
  onCopySuccess: (shortUrl: string) => void;
  externalFocusTrigger?: number;
}

function validateUrl(rawValue: string): string | null {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return "Please enter a destination URL to shorten.";
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "URL must begin with http:// or https://";
    }
    if (!parsed.hostname.includes(".")) {
      return "Please enter a valid domain name (e.g., https://example.com).";
    }
    return null;
  } catch {
    return "Please enter a valid URL including http:// or https://";
  }
}

export const UrlShortenerForm: React.FC<UrlShortenerFormProps> = ({
  onCreateShortUrl,
  onCopySuccess,
  externalFocusTrigger,
}) => {
  const { tokens, isDark } = useTheme();
  const [urlInput, setUrlInput] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [latestCreated, setLatestCreated] = useState<ShortUrlRecord | null>(
    null,
  );
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  React.useEffect(() => {
    if (externalFocusTrigger && externalFocusTrigger > 0) {
      const inputEl = document.getElementById("shorten-url-input");
      inputEl?.focus();
    }
  }, [externalFocusTrigger]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationError = validateUrl(urlInput);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(undefined);
    setIsSubmitting(true);
    setCopied(false);

    try {
      const created = await onCreateShortUrl(urlInput.trim());
      setLatestCreated(created);
      setUrlInput("");
      showToast("Link created successfully", "success");
    } catch (error) {
      console.log(error);

      showToast(getErrorMessage(error), "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!latestCreated) return;
    try {
      await navigator.clipboard.writeText(latestCreated.shortUrl);
      setCopied(true);
      onCopySuccess(latestCreated.shortUrl);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onCopySuccess(latestCreated.shortUrl);
    }
  };

  const handleReset = () => {
    setUrlInput("");
    setError(undefined);
    setLatestCreated(null);
    setCopied(false);
  };

  return (
    <section
      aria-labelledby="shortener-heading"
      style={{
        backgroundColor: tokens.cardBg,
        borderColor: tokens.border,
      }}
      className="rounded-2xl border p-5 sm:p-6 shadow-xs"
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div
            style={{
              backgroundColor: tokens.accentSoftBg,
              color: isDark ? "#2DD4BF" : "#115E59",
            }}
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          >
            <Scissors className="w-4 h-4" />
          </div>
          <div>
            <h3
              id="shortener-heading"
              style={{ color: tokens.textMain }}
              className="text-base sm:text-lg font-bold"
            >
              Shorten a URL
            </h3>
            <p
              style={{ color: tokens.textSecondary }}
              className="text-xs sm:text-sm"
            >
              Paste any long link below to generate a clean, shareable short
              URL.
            </p>
          </div>
        </div>

        {(urlInput || latestCreated || error) && (
          <Button
            type="button"
            variant="ghost"
            onClick={handleReset}
            leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            className="text-xs px-2.5"
          >
            Reset
          </Button>
        )}
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col sm:flex-row items-stretch sm:items-start gap-3"
      >
        <div className="flex-1">
          <Input
            id="shorten-url-input"
            type="url"
            value={urlInput}
            onChange={(e) => {
              setUrlInput(e.target.value);
              if (error) setError(undefined);
            }}
            placeholder="https://example.com/very/long/marketing-campaign-url"
            aria-label="Destination URL"
            error={error}
            disabled={isSubmitting}
            leftIcon={<Link2 className="w-4 h-4" />}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          isLoading={isSubmitting}
          className="w-full sm:w-auto sm:min-w-[152px] min-h-[44px]"
        >
          {isSubmitting ? "Shortening..." : "Shorten URL"}
        </Button>
      </form>

      {/* Distinct Generated Short URL Result Box */}
      {latestCreated && (
        <div
          style={{
            backgroundColor: isDark ? "rgba(45, 212, 191, 0.08)" : "#F0FDFA",
            borderColor: isDark ? "#2DD4BF" : "#115E59",
          }}
          className="mt-5 rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="min-w-0 space-y-1">
            <span
              style={{ color: isDark ? "#5EEAD4" : "#115E59" }}
              className="inline-block text-[11px] font-semibold uppercase tracking-wider"
            >
              Short URL Ready
            </span>
            <div className="flex items-center gap-2">
              <a
                href={latestCreated.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: tokens.textMain }}
                className="text-base sm:text-lg font-bold tracking-tight hover:underline truncate"
              >
                {latestCreated.shortUrl}
              </a>
              <ExternalLink
                style={{ color: tokens.textSecondary }}
                className="w-4 h-4 shrink-0"
              />
            </div>
            <p
              style={{ color: tokens.textSecondary }}
              className="text-xs truncate"
            >
              Destination: {latestCreated.originalUrl}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="primary"
              onClick={handleCopy}
              leftIcon={
                copied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )
              }
              className="w-full sm:w-auto"
            >
              {copied ? "Copied" : "Copy Link"}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};
