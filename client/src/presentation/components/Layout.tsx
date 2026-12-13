import { useMemo, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Header } from "./dashboard/Header";
import { Sidebar } from "./dashboard/Sidebar";
import { useTheme } from "../../context/ThemeContext";
import { LogIn } from "lucide-react";

export interface DashboardOutletContext {
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  focusShortenerCount: number;
  setFocusShortenerCount: React.Dispatch<React.SetStateAction<number>>;
}

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/links": "Links",
  "/dashboard/analytics": "Analytics",
  "/dashboard/settings": "Settings",
};

export interface StoredUser {
  id: string;
  fullName: string;
  email: string;
}

function getStoredUser(): StoredUser | null {
  const raw = localStorage.getItem("user");
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export function DashboardLayout() {
  const { pathname } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [focusShortenerCount, setFocusShortenerCount] = useState(0);

  const pageTitle = useMemo(
    () => PAGE_TITLES[pathname] ?? "Dashboard",
    [pathname],
  );
  const { tokens } = useTheme();
  const CURRENT_USER = getStoredUser();
  console.log("current user", CURRENT_USER);

  if (!CURRENT_USER) return null;
  return (
    <div
      style={{
        backgroundColor: tokens.bg,
        color: tokens.textMain,
      }}
      className="min-h-screen w-full overflow-x-hidden flex transition-colors"
    >
      <Sidebar
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

       <div className="flex min-w-0 flex-1 flex-col">
        <Header
          pageTitle={pageTitle}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          user={CURRENT_USER}
        />

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
          <Outlet
            context={{
              searchQuery,
              setSearchQuery,
              focusShortenerCount,
              setFocusShortenerCount,
            }}
          />
        </main>
      </div>
    </div>
  );
}
