export declare class CreateLinkDto {
    originalUrl: string;
    title?: string;
    description?: string;
    expiresAt?: string;
}
export declare class DashboardStatsDto {
    totalLinks: number;
    totalClicks: number;
    activeLinks: number;
    recentLinksCount: number;
}
export interface LinkDto {
    id: string;
    originalUrl: string;
    shortCode: string;
    shortUrl: string;
    createdAt: string;
    clicks: number;
    status: "active" | "inactive";
    title?: string;
}
export interface DashBoardData {
    stats: DashboardStatsDto;
    links: LinkDto[];
}
