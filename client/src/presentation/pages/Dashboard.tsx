import React, { useEffect, useMemo, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  Link2,
  MousePointerClick,
  Activity,
  Clock,
  X,
  ExternalLink,
} from "lucide-react";

import { fetchMockUrls, createMockShortUrl } from "../../data/mockUrls";

import type {
  SortOrder,
  ShortUrlRecord,
  ToastMessage,
} from "../../types/url.types";

import { WelcomeSection } from "../components/dashboard/WelcomeSession";
import { UrlShortenerForm } from "../components/dashboard/UrlShortenerForm";
import { StatisticsCard } from "../components/dashboard/StatisticsCard";
import { RecentLinks } from "../components/dashboard/RecentLinks";
import { StatsSkeleton } from "../components/dashboard/DashboardSkeleton";
import { EmptyState } from "../components/dashboard/EmptyState";


import { useTheme } from "../../context/ThemeContext";
import { showToast } from "../../libraries/toater";

const CURRENT_USER = {
  name: "Jamsheera",
  email: "jamsheera@linkflow.io",
};

export const DashboardPage: React.FC = () => {
  const { tokens, isDark } = useTheme();
  const location = useLocation();

  const [links, setLinks] = useState<ShortUrlRecord[]>([]);
  const [isLoadingLinks, setIsLoadingLinks] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  const [focusShortenerCount, setFocusShortenerCount] = useState<number>(0);
  const [selectedLink, setSelectedLink] = useState<ShortUrlRecord | null>(null);

  // Load initial mock links (ready to swap with NestJS GET /links)
  useEffect(() => {
    let isMounted = true;
    setIsLoadingLinks(true);

    fetchMockUrls().then((records) => {
      if (isMounted) {
        setLinks(records);
        setIsLoadingLinks(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleCreateShortUrl = async (
    originalUrl: string,
  ): Promise<ShortUrlRecord> => {
    const newRecord = await createMockShortUrl(originalUrl);
    setLinks((prev) => [newRecord, ...prev]);
    // showToast("Short URL created", newRecord.shortUrl);
    return newRecord;
  };

  const handleCopySuccess = (shortUrl: string) => {
    // showToast("Copied to clipboard", shortUrl);
  };

  // Compute statistics from current link collection
  const stats = useMemo(() => {
    const totalLinks = links.length;
    const totalClicks = links.reduce((sum, item) => sum + item.clicks, 0);
    const activeLinks = links.filter((item) => item.status === "active").length;

    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const recentLinksCount = links.filter(
      (item) => new Date(item.createdAt).getTime() >= sevenDaysAgo,
    ).length;

    return {
      totalLinks,
      totalClicks,
      activeLinks,
      recentLinksCount,
    };
  }, [links]);
  const navigate = useNavigate();
  // Filter and sort links
  const filteredAndSortedLinks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = query
      ? links.filter(
          (item) =>
            item.originalUrl.toLowerCase().includes(query) ||
            item.shortUrl.toLowerCase().includes(query) ||
            item.shortCode.toLowerCase().includes(query) ||
            (item.title && item.title.toLowerCase().includes(query)),
        )
      : links;

    return [...filtered].sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime();
      const timeB = new Date(b.createdAt).getTime();
      return sortOrder === "newest" ? timeB - timeA : timeA - timeB;
    });
  }, [links, searchQuery, sortOrder]);

  // Determine active section from URL path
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

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {activeSection === "overview" && (
        <>
          <WelcomeSection userName={CURRENT_USER.name} />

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
              <StatisticsCard
                label="Total Links Created"
                value={stats.totalLinks}
                helperText="All shortened URLs in workspace"
                icon={<Link2 className="w-5 h-5" />}
              />
              <StatisticsCard
                label="Total Clicks"
                value={stats.totalClicks}
                helperText="Cumulative redirects tracked"
                icon={<MousePointerClick className="w-5 h-5" />}
              />
              <StatisticsCard
                label="Active Links"
                value={stats.activeLinks}
                helperText="Currently accepting redirects"
                icon={<Activity className="w-5 h-5" />}
              />
              <StatisticsCard
                label="Links Created Recently"
                value={stats.recentLinksCount}
                helperText="Added in the last 7 days"
                icon={<Clock className="w-5 h-5" />}
              />
            </section>
          )}

          <RecentLinks
            links={filteredAndSortedLinks}
            totalUnfilteredCount={links.length}
            isLoading={isLoadingLinks}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortOrder={sortOrder}
            onToggleSortOrder={() =>
              setSortOrder((prev: "newest" | "oldest") =>
                prev === "newest" ? "oldest" : "newest",
              )
            }
            onCopySuccess={handleCopySuccess}
            onCreateFirstLink={() => setFocusShortenerCount((prev) => prev + 1)}
            onSelectLinkDetails={(record) => setSelectedLink(record)}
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
            links={filteredAndSortedLinks}
            totalUnfilteredCount={links.length}
            isLoading={isLoadingLinks}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortOrder={sortOrder}
            onToggleSortOrder={() =>
              setSortOrder((prev: "newest" | "oldest") =>
                prev === "newest" ? "oldest" : "newest",
              )
            }
            onCopySuccess={handleCopySuccess}
            onCreateFirstLink={() => setFocusShortenerCount((prev) => prev + 1)}
            onSelectLinkDetails={(record) => setSelectedLink(record)}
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
              <span className="font-semibold">{CURRENT_USER.name}</span>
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
    </main>
  );

  // return (
  //   <div
  //     style={{
  //       backgroundColor: tokens.bg,
  //       color: tokens.textMain,
  //     }}
  //     className="min-h-screen w-full overflow-x-hidden flex transition-colors"
  //   >
  //     <Sidebar
  //       isMobileOpen={isMobileMenuOpen}
  //       onCloseMobile={() => setIsMobileMenuOpen(false)}
  //     />

  //     <div className="flex-1 flex flex-col min-w-0">
  //       <Header
  //         pageTitle={pageTitleMap[activeSection]}
  //         searchQuery={searchQuery}
  //         onSearchChange={setSearchQuery}
  //         onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
  //         userName={CURRENT_USER.name}
  //         userEmail={CURRENT_USER.email}
  //       />

  //       <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
  //         {activeSection === "overview" && (
  //           <>
  //             <WelcomeSection userName={CURRENT_USER.name} />

  //             <UrlShortenerForm
  //               onCreateShortUrl={handleCreateShortUrl}
  //               onCopySuccess={handleCopySuccess}
  //               externalFocusTrigger={focusShortenerCount}
  //             />

  //             {/* Statistics Cards */}
  //             {isLoadingLinks ? (
  //               <StatsSkeleton />
  //             ) : (
  //               <section
  //                 aria-label="Link statistics"
  //                 className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
  //               >
  //                 <StatisticsCard
  //                   label="Total Links Created"
  //                   value={stats.totalLinks}
  //                   helperText="All shortened URLs in workspace"
  //                   icon={<Link2 className="w-5 h-5" />}
  //                 />
  //                 <StatisticsCard
  //                   label="Total Clicks"
  //                   value={stats.totalClicks}
  //                   helperText="Cumulative redirects tracked"
  //                   icon={<MousePointerClick className="w-5 h-5" />}
  //                 />
  //                 <StatisticsCard
  //                   label="Active Links"
  //                   value={stats.activeLinks}
  //                   helperText="Currently accepting redirects"
  //                   icon={<Activity className="w-5 h-5" />}
  //                 />
  //                 <StatisticsCard
  //                   label="Links Created Recently"
  //                   value={stats.recentLinksCount}
  //                   helperText="Added in the last 7 days"
  //                   icon={<Clock className="w-5 h-5" />}
  //                 />
  //               </section>
  //             )}

  //             <RecentLinks
  //               links={filteredAndSortedLinks}
  //               totalUnfilteredCount={links.length}
  //               isLoading={isLoadingLinks}
  //               searchQuery={searchQuery}
  //               onSearchChange={setSearchQuery}
  //               sortOrder={sortOrder}
  //               onToggleSortOrder={() =>
  //                 setSortOrder((prev: "newest" | "oldest") =>
  //                   prev === "newest" ? "oldest" : "newest",
  //                 )
  //               }
  //               onCopySuccess={handleCopySuccess}
  //               onCreateFirstLink={() =>
  //                 setFocusShortenerCount((prev) => prev + 1)
  //               }
  //               onSelectLinkDetails={(record) => setSelectedLink(record)}
  //             />
  //           </>
  //         )}

  //         {activeSection === "links" && (
  //           <>
  //             <UrlShortenerForm
  //               onCreateShortUrl={handleCreateShortUrl}
  //               onCopySuccess={handleCopySuccess}
  //               externalFocusTrigger={focusShortenerCount}
  //             />
  //             <RecentLinks
  //               links={filteredAndSortedLinks}
  //               totalUnfilteredCount={links.length}
  //               isLoading={isLoadingLinks}
  //               searchQuery={searchQuery}
  //               onSearchChange={setSearchQuery}
  //               sortOrder={sortOrder}
  //               onToggleSortOrder={() =>
  //                 setSortOrder((prev: "newest" | "oldest") =>
  //                   prev === "newest" ? "oldest" : "newest",
  //                 )
  //               }
  //               onCopySuccess={handleCopySuccess}
  //               onCreateFirstLink={() =>
  //                 setFocusShortenerCount((prev) => prev + 1)
  //               }
  //               onSelectLinkDetails={(record) => setSelectedLink(record)}
  //             />
  //           </>
  //         )}

  //         {activeSection === "analytics" && (
  //           <EmptyState variant="no-analytics" />
  //         )}

  //         {activeSection === "settings" && (
  //           <section
  //             style={{
  //               backgroundColor: tokens.cardBg,
  //               borderColor: tokens.border,
  //             }}
  //             className="rounded-2xl border p-6 space-y-4 max-w-2xl"
  //           >
  //             <div>
  //               <h2 className="text-lg font-bold">Workspace Settings</h2>
  //               <p
  //                 style={{ color: tokens.textSecondary }}
  //                 className="text-sm mt-1"
  //               >
  //                 Account profile and default short-domain preferences.
  //               </p>
  //             </div>
  //             <div
  //               style={{ borderColor: tokens.border }}
  //               className="pt-4 border-t grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm"
  //             >
  //               <div>
  //                 <span
  //                   style={{ color: tokens.textSecondary }}
  //                   className="block text-xs"
  //                 >
  //                   Display Name
  //                 </span>
  //                 <span className="font-semibold">{CURRENT_USER.name}</span>
  //               </div>
  //               <div>
  //                 <span
  //                   style={{ color: tokens.textSecondary }}
  //                   className="block text-xs"
  //                 >
  //                   Email Address
  //                 </span>
  //                 <span className="font-semibold">{CURRENT_USER.email}</span>
  //               </div>
  //               <div>
  //                 <span
  //                   style={{ color: tokens.textSecondary }}
  //                   className="block text-xs"
  //                 >
  //                   Default Short Domain
  //                 </span>
  //                 <span className="font-semibold">lkflw.io</span>
  //               </div>
  //               <div>
  //                 <span
  //                   style={{ color: tokens.textSecondary }}
  //                   className="block text-xs"
  //                 >
  //                   API Status
  //                 </span>
  //                 <span
  //                   style={{ color: isDark ? "#5EEAD4" : "#115E59" }}
  //                   className="font-semibold"
  //                 >
  //                   Ready for NestJS integration
  //                 </span>
  //               </div>
  //             </div>
  //           </section>
  //         )}
  //       </main>
  //     </div>

  //     {/* Link Details Placeholder Modal */}
  //     {selectedLink && (
  //       <div
  //         role="dialog"
  //         aria-modal="true"
  //         aria-labelledby="link-details-title"
  //         className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
  //       >
  //         <div
  //           style={{
  //             backgroundColor: tokens.cardBg,
  //             borderColor: tokens.border,
  //             color: tokens.textMain,
  //           }}
  //           className="w-full max-w-md rounded-2xl border p-6 shadow-xl space-y-4"
  //         >
  //           <div className="flex items-start justify-between gap-3">
  //             <div>
  //               <span
  //                 style={{ color: isDark ? "#5EEAD4" : "#115E59" }}
  //                 className="text-xs font-semibold uppercase tracking-wider"
  //               >
  //                 Link Summary
  //               </span>
  //               <h3
  //                 id="link-details-title"
  //                 className="text-lg font-bold mt-0.5"
  //               >
  //                 {selectedLink.shortUrl.replace(/^https?:\/\//, "")}
  //               </h3>
  //             </div>
  //             <button
  //               type="button"
  //               onClick={() => setSelectedLink(null)}
  //               aria-label="Close link details"
  //               style={{ color: tokens.textSecondary }}
  //               className="p-1.5 rounded-lg cursor-pointer"
  //             >
  //               <X className="w-4 h-4" />
  //             </button>
  //           </div>

  //           <div className="space-y-3 text-sm">
  //             <div>
  //               <span
  //                 style={{ color: tokens.textSecondary }}
  //                 className="block text-xs mb-1"
  //               >
  //                 Destination URL
  //               </span>
  //               <a
  //                 href={selectedLink.originalUrl}
  //                 target="_blank"
  //                 rel="noopener noreferrer"
  //                 style={{ color: isDark ? "#5EEAD4" : "#115E59" }}
  //                 className="inline-flex items-center gap-1 break-all hover:underline"
  //               >
  //                 <span>{selectedLink.originalUrl}</span>
  //                 <ExternalLink className="w-3.5 h-3.5 shrink-0" />
  //               </a>
  //             </div>

  //             <div className="grid grid-cols-2 gap-3 pt-2">
  //               <div
  //                 style={{
  //                   backgroundColor: tokens.subtleBg,
  //                   borderColor: tokens.border,
  //                 }}
  //                 className="p-3 rounded-xl border"
  //               >
  //                 <span
  //                   style={{ color: tokens.textSecondary }}
  //                   className="block text-xs"
  //                 >
  //                   Total Clicks
  //                 </span>
  //                 <span className="text-lg font-bold">
  //                   {selectedLink.clicks.toLocaleString()}
  //                 </span>
  //               </div>
  //               <div
  //                 style={{
  //                   backgroundColor: tokens.subtleBg,
  //                   borderColor: tokens.border,
  //                 }}
  //                 className="p-3 rounded-xl border"
  //               >
  //                 <span
  //                   style={{ color: tokens.textSecondary }}
  //                   className="block text-xs"
  //                 >
  //                   Status
  //                 </span>
  //                 <span className="text-lg font-bold capitalize">
  //                   {selectedLink.status}
  //                 </span>
  //               </div>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     )}

  //     <Toast toast={toast} onDismiss={() => setToast(null)} />
  //   </div>
  // );
};
