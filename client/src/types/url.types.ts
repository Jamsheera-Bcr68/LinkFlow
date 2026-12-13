export type LinkStatus = 'active' | 'inactive';

export interface ShortUrlRecord {
  id: string;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  createdAt: string; // ISO 8601 string
  clicks: number;
  status: LinkStatus;
  title?: string;
}

export interface DashboardStats {
  totalLinks: number;
  totalClicks: number;
  activeLinks: number;
  recentLinksCount: number;
}

export type SortOrder = 'newest' | 'oldest';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}