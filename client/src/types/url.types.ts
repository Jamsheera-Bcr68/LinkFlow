import type { LucideIcon } from "lucide-react";

export type LinkStatus = "active" | "inactive";

export interface ShortUrlRecord {
  id: string;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  createdAt: string;
  clicks: number;
  status: LinkStatus;
  title?: string;
}
export interface DashboardStatsCards {
  label: string;
  value: number;
  helperText: string;
  icon: LucideIcon;
}
export interface DashboardStats {
  totalLinks: number;
  totalClicks: number;
  activeLinks: number;
  recentLinksCount: number;
}

export type SortOrder = "newest" | "oldest";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}
