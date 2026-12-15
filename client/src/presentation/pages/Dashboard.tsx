import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Link2, MousePointerClick, Activity, Clock } from "lucide-react";
import { Pagination } from "../components/common/Pagination";

import {
  type ShortUrlRecord,
  type DashboardStats,
  type DashboardStatsCards,
} from "../../types/url.types";

import { WelcomeSection } from "../components/dashboard/WelcomeSession";
import { UrlShortenerForm } from "../components/dashboard/UrlShortenerForm";
import { StatisticsCard } from "../components/dashboard/StatisticsCard";
import { RecentLinks } from "../components/dashboard/RecentLinks";
import { StatsSkeleton } from "../components/dashboard/DashboardSkeleton";
import { EmptyState } from "../components/dashboard/EmptyState";

import { useTheme } from "../../context/ThemeContext";
import { getErrorMessage, showToast } from "../../libraries/toater";
import { getStoredUser } from "../components/Layout";
import { linkService } from "../../api.services/link.service";

export const DashboardPage: React.FC = () => {
  const { tokens, isDark } = useTheme();
  const location = useLocation();

  const [links, setLinks] = useState<ShortUrlRecord[]>([]);
  const [isLoadingLinks, setIsLoadingLinks] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [page, setPage] = useState<number>(1);
  const [limit] = useState(10);
  const [sortBy, setSortBy] = useState<"newest" | "oldest">("newest");
  const [focusShortenerCount, setFocusShortenerCount] = useState<number>(0);

  const [stats, setStats] = useState<DashboardStats>({
    totalLinks: 0,
    totalClicks: 0,
    activeLinks: 0,
    recentLinksCount: 0,
  });
  const [totalDocs, setTotalDocs] = useState<number>(0);
  const getFilteredLinks = useCallback(async () => {
    try {
      setIsLoadingLinks(true);

      const data = await linkService.getLinks(searchQuery, page, limit, sortBy);

      setLinks(data.links);
      setTotalDocs(data.totalDocs);
    } catch (error) {
      console.log(error);
      showToast(getErrorMessage(error), "error");
    } finally {
      setIsLoadingLinks(false);
    }
  }, [searchQuery, page, limit, sortBy]);

  useEffect(() => {
    getFilteredLinks();
  }, [getFilteredLinks]);

  useEffect(() => {
    const getData = async () => {
      setIsLoadingLinks(true);
      try {
        const data = await linkService.dashboardData();
        console.log("dashboard", data);
        // setLinks(data.links);
        const statusData: DashboardStats = data.stats;
        // setTotalDocs(statusData.totalLinks);
        setStats(statusData);

        // setIsLoadingLinks(false);
      } catch (error) {
        console.log(error);
        setIsLoadingLinks(false);
        showToast(getErrorMessage(error), "error");
      }
    };

    getData();
  }, []);

  const CURRENT_USER = getStoredUser();

  const handleCreateShortUrl = async (
    originalUrl: string,
  ): Promise<ShortUrlRecord> => {
    const data = await linkService.createNewShortUrl(originalUrl);
    setLinks((prev) => [data.newLink, ...prev.slice(0, -1)]);
    setStats((prev) => ({
      ...prev,
      totalLinks: prev.totalLinks + 1,
      activeLinks: prev.activeLinks + 1,
      recentLinksCount: prev.recentLinksCount + 1,
    }));

    return data.newLink;
  };

  const handleCopySuccess = () => {
    showToast("Copied to clipboard", "success");
  };

  const statusCards = useMemo<DashboardStatsCards[]>(() => {
    return [
      {
        label: "Total Links Created",
        value: stats.totalLinks,
        helperText: "All shortened URLs in workspace",
        icon: Link2,
      },
      {
        label: "Total Clicks",
        value: stats.totalClicks,
        helperText: "Cumulative redirects tracked",
        icon: MousePointerClick,
      },
      {
        label: "Active Links",
        value: stats.activeLinks,
        helperText: "Currently accepting redirects",
        icon: Activity,
      },
      {
        label: "Links Created Recently",
        value: stats.recentLinksCount,
        helperText: "Added in the last 7 days",
        icon: Clock,
      },
    ];
  }, [stats]);

  const activeSection = useMemo(() => {
    if (location.pathname.endsWith("/links")) return "links";
    if (location.pathname.endsWith("/analytics")) return "analytics";
    if (location.pathname.endsWith("/settings")) return "settings";
    return "overview";
  }, [location.pathname]);

  const user = localStorage.getItem("user");
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (!CURRENT_USER) return null;
  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {activeSection === "overview" && (
        <>
          <WelcomeSection userName={CURRENT_USER.fullName} />

          <UrlShortenerForm
            onCreateShortUrl={handleCreateShortUrl}
            onCopySuccess={handleCopySuccess}
            externalFocusTrigger={focusShortenerCount}
          />

          {/* Statistics Cards */}
          {isLoadingLinks ? (
            <StatsSkeleton />
          ) : (
            <section
              aria-label="Link statistics"
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
            >
              {statusCards.map((st, i) => {
                return (
                  <StatisticsCard
                    key={i}
                    label={st.label}
                    value={st.value}
                    helperText={st.helperText}
                    icon={st.icon}
                  />
                );
              })}
            </section>
          )}

          <RecentLinks
            updateLinks={setLinks}
            currentCount={links.length}
            totalDocs={totalDocs}
            links={links}
            totalUnfilteredCount={links.length}
            isLoading={isLoadingLinks}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortOrder={sortBy}
            onToggleSortOrder={() =>
              setSortBy((prev: "newest" | "oldest") =>
                prev === "newest" ? "oldest" : "newest",
              )
            }
            onCopySuccess={handleCopySuccess}
            onCreateFirstLink={() => setFocusShortenerCount((prev) => prev + 1)}
            onSelectLinkDetails={() => {}}
          />
        </>
      )}

      {activeSection === "links" && (
        <>
          <UrlShortenerForm
            onCreateShortUrl={handleCreateShortUrl}
            onCopySuccess={handleCopySuccess}
            externalFocusTrigger={focusShortenerCount}
          />
          <RecentLinks
            updateLinks={setLinks}
            totalDocs={totalDocs}
            links={links}
            totalUnfilteredCount={links.length}
            isLoading={isLoadingLinks}
            searchQuery={searchQuery}
            currentCount={links.length}
            onSearchChange={setSearchQuery}
            sortOrder={sortBy}
            onToggleSortOrder={() =>
              setSortBy((prev: "newest" | "oldest") =>
                prev === "newest" ? "oldest" : "newest",
              )
            }
            onCopySuccess={handleCopySuccess}
            onCreateFirstLink={() => setFocusShortenerCount((prev) => prev + 1)}
            onSelectLinkDetails={() => {}}
          />
        </>
      )}

      {activeSection === "analytics" && <EmptyState variant="no-analytics" />}

      {activeSection === "settings" && (
        <section
          style={{
            backgroundColor: tokens.cardBg,
            borderColor: tokens.border,
          }}
          className="rounded-2xl border p-6 space-y-4 max-w-2xl"
        >
          <div>
            <h2 className="text-lg font-bold">Workspace Settings</h2>
            <p style={{ color: tokens.textSecondary }} className="text-sm mt-1">
              Account profile and default short-domain preferences.
            </p>
          </div>
          <div
            style={{ borderColor: tokens.border }}
            className="pt-4 border-t grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm"
          >
            <div>
              <span
                style={{ color: tokens.textSecondary }}
                className="block text-xs"
              >
                Display Name
              </span>
              <span className="font-semibold">{CURRENT_USER.fullName}</span>
            </div>
            <div>
              <span
                style={{ color: tokens.textSecondary }}
                className="block text-xs"
              >
                Email Address
              </span>
              <span className="font-semibold">{CURRENT_USER.email}</span>
            </div>
            <div>
              <span
                style={{ color: tokens.textSecondary }}
                className="block text-xs"
              >
                Default Short Domain
              </span>
              <span className="font-semibold">lkflw.io</span>
            </div>
            <div>
              <span
                style={{ color: tokens.textSecondary }}
                className="block text-xs"
              >
                API Status
              </span>
              <span
                style={{ color: isDark ? "#5EEAD4" : "#115E59" }}
                className="font-semibold"
              >
                Ready for NestJS integration
              </span>
            </div>
          </div>
        </section>
      )}

      <Pagination
        currentPage={page}
        totalItems={totalDocs}
        onPageChange={setPage}
        pageSize={limit}
      />
    </main>
  );
};
