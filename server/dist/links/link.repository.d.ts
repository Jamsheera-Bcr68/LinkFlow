import { DeepPartial, Repository } from "typeorm";
import { Link } from "./entities/link.entites";
import { DashboardStatsDto } from "./link.dto";
export declare class LinkRepository {
    private readonly repository;
    constructor(repository: Repository<Link>);
    create(data: DeepPartial<Link>): Promise<Link>;
    save(data: Link): Promise<Link>;
    findByCode(code: string): Promise<Link | null>;
    getStatusData(userId: string): Promise<DashboardStatsDto>;
    getLinks(userId: string, search: string, limit?: number, page?: number, sortBy?: string): Promise<Link[]>;
    incrementClickAndFindByCode(shortCode: string): Promise<{
        id: string;
        shortCode: string;
        originalUrl: string;
        clickCount: number;
        lastClickedAt: any;
    } | null>;
}
