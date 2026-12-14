import { CreateLinkDto } from "./link.dto";
import { LinkService } from "./link.service";
import { Request } from "express";
export declare class LinkController {
    private _linkService;
    constructor(_linkService: LinkService);
    createLink(linkDto: CreateLinkDto, req: Request): Promise<{
        message: string;
        newLink: import("./link.dto").LinkDto;
    }>;
    getDashboarData(req: Request): Promise<import("./link.dto").DashBoardData>;
    getRedirectUrl(shortCode: string): Promise<{
        message: string;
        originalUrl: string;
    }>;
    getAllLinks(search: string, page: string, limit: string, sortBy: "newest" | "oldest", req: Request): Promise<{
        totalDocs: number;
        links: import("./link.dto").LinkDto[];
        message: string;
    }>;
}
