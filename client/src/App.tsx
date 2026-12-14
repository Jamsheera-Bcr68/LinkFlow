import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import "./App.css";
import { Toaster } from "react-hot-toast";
import { DashboardLayout } from "./presentation/components/Layout";
import { ProtectedRoutes } from "./routes/ProtectedRoutes";
import { DashboardPage } from "./presentation/pages/Dashboard";
import { PublicRoutes } from "./routes/PublicRoutes";
import LoginPage from "./presentation/pages/LoginPage";
import SignupPage from "./presentation/pages/Signup";
import RedirectPage from "./presentation/pages/RedirectPage";

export default function App() {
  return (
    <>
      <Toaster position="top-center" />
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/signup"
              element={
                <PublicRoutes>
                  <SignupPage />
                </PublicRoutes>
              }
            />
            <Route
              path="/login"
              element={
                <PublicRoutes>
                  <LoginPage />
                </PublicRoutes>
              }
            />
            <Route path="/:shortCode" element={<RedirectPage />} />
            <Route
              path="/"
              element={
                <ProtectedRoutes>
                  <DashboardLayout />
                </ProtectedRoutes>
              }
            >
              <Route index element={<DashboardPage />} />
              {/* <Route path="links" element={<LinksPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="settings" element={<SettingsPage />} /> */}
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </>
  );
}
