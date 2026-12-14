import { CreateLinkDto, DashBoardData, LinkDto } from "./link.dto";
import { LinkRepository } from "./link.repository";
import { ConfigService } from "@nestjs/config";
import { UsersService } from "../users/user.service";
export declare class LinkService {
    private readonly linkRepository;
    private readonly configService;
    private readonly userService;
    constructor(linkRepository: LinkRepository, configService: ConfigService, userService: UsersService);
    createLink(userId: string, linkDto: CreateLinkDto): Promise<LinkDto>;
    private normalizeUrl;
    private generateUniqueShortCode;
    dashboardData(userId: string): Promise<DashBoardData>;
    getOriginalUrl(shorCode: string): Promise<string>;
    getAllLinks(userId: string, search: string | undefined, page: number | undefined, limit: number | undefined, sortBy: "newest" | "oldest"): Promise<{
        totalDocs: number;
        links: LinkDto[];
    }>;
}
