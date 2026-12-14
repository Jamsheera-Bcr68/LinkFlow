export declare class Link {
    id: string;
    userId: string;
    originalUrl: string;
    shortCode: string;
    title: string | null;
    description: string | null;
    isActive: boolean;
    expiresAt: Date | null;
    clickCount: number;
    lastClickedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}
