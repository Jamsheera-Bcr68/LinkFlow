import { Navigate } from "react-router-dom";
import { type ReactNode } from "react";

export const ProtectedRoutes = ({ children }: { children: ReactNode }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};
