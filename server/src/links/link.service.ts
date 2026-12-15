import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from "@nestjs/common";
import {
  CreateLinkDto,
  DashBoardData,
  DashboardStatsDto,
  LinkDto,
} from "./link.dto";
import { LinkRepository } from "./link.repository";

import { LinkMapper } from "./link.mapper";
import { ConfigService } from "@nestjs/config";
import { randomBytes } from "node:crypto";
import { messages } from "../constants/messages";
import { UsersService } from "../users/user.service";
import { Link } from "./entities/link.entites";

@Injectable()
export class LinkService {
  constructor(
    private readonly linkRepository: LinkRepository,
    private readonly configService: ConfigService,
    private readonly userService: UsersService,
  ) {}

  async createLink(userId: string, linkDto: CreateLinkDto) {
    const normalizedUrl = this.normalizeUrl(linkDto.originalUrl);
    const shortCode = await this.generateUniqueShortCode();

    const newLink = await this.linkRepository.create({
      ...linkDto,
      originalUrl: normalizedUrl,
      shortCode,
      userId,
      clickCount: 0,
      isActive: true,
      expiresAt: null,
    });

    const saved = await this.linkRepository.save(newLink);
    const baseUrl =
      this.configService.get<string>("FRONTEND_URL") ?? "http://localhost:5173";

    return LinkMapper.toLinkDto(saved, baseUrl);
  }

  private normalizeUrl(rawUrl: string): string {
    const trimmed = rawUrl.trim();
    let parsed: URL;

    try {
      parsed = new URL(trimmed);
    } catch {
      throw new BadRequestException("Please enter a valid URL");
    }

    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new BadRequestException("Only http and https URLs are allowed");
    }

    return parsed.toString();
  }

  private async generateUniqueShortCode(length = 7): Promise<string> {
    const alphabet =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    for (let attempt = 0; attempt < 5; attempt++) {
      const bytes = randomBytes(length);
      let code = "";
      for (let i = 0; i < length; i++) {
        code += alphabet[bytes[i] % alphabet.length];
      }

      const exists = await this.linkRepository.findByCode(code);
      if (!exists) {
        return code;
      }
    }

    throw new ConflictException(messages.error.SHORT_LINK_CONFLICT);
  }

  async dashboardData(userId: string): Promise<DashBoardData> {
    const user = await this.userService.findById(userId);
    if (!user) throw new UnauthorizedException(messages.error.UNAUTHERISED);
    const status: DashboardStatsDto =
      await this.linkRepository.getStatusData(userId);
    const { links } = await this.getAllLinks(userId, "", 1, 10, "newest");

    return { stats: status, links };
  }

  async getOriginalUrl(shorCode: string): Promise<string> {
    const link =
      await this.linkRepository.incrementClickAndFindByCode(shorCode);

    if (!link) {
      throw new NotFoundException(messages.error.NOT_FOUND("Link Details"));
    }

    return link.originalUrl;
  }

  async getAllLinks(
    userId: string,
    search: string = "",
    page: number = 1,
    limit: number = 10,
    sortBy: "newest" | "oldest",
  ): Promise<{ totalDocs: number; links: LinkDto[] }> {
    const docs = await this.linkRepository.getLinks(
      userId,
      search,
      limit,
      page,
      sortBy,
    );
    const baseUrl =
      this.configService.get<string>("FRONTEND_URL") ?? "http://localhost:5173";
    const dtoList = docs.map((d) => LinkMapper.toLinkDto(d, baseUrl));
    const docCount = (await this.linkRepository.getStatusData(userId))
      .totalLinks;
    return { links: dtoList, totalDocs: docCount };
  }

  
  async deleteLinkById(userId: string, linkId: string): Promise<void> {
    const link = await this.linkRepository.findById(linkId);
    if (!link) throw new NotFoundException(messages.error.NOT_FOUND("Link"));
    if (link.userId !== userId)
      throw new UnauthorizedException(messages.error.UNAUTHERISED);
    await this.linkRepository.deleteLinkById(linkId);
  }
}
