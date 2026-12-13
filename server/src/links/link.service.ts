import { Injectable } from "@nestjs/common";
import { CreateLinkDto } from "./link.dto";
import { LinkRepository } from "./link.repository";
import { Link } from "./entities/link.entites";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class LinkService {
  constructor(
    @InjectRepository(Link)
    private readonly linkRepository: Repository<Link>,
    private readonly configService: ConfigService,
  ) {}

  async createLink(linkDto: CreateLinkDto, userId: string) {
    const normalizedUrl = this.normalizeUrl(linkDto.originalUrl);
    const shortCode = await this.generateUniqueShortCode();

    const newLink = this.linkRepository.create({
      ...linkDto,
      originalUrl: normalizedUrl,
      shortCode,
      userId,
      clicks: 0,
      status: "active",
    });

    const saved = await this.linkRepository.save(newLink);
    const baseUrl =
      this.configService.get<string>("SHORT_BASE_URL") ??
      "http://localhost:3000";

    return {
      ...saved,
      shortUrl: `${baseUrl.replace(/\/+$/, "")}/${saved.shortCode}`,
    };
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

      const exists = await this.linkRepository.findOne({
        where: { shortCode: code },
      });
      if (!exists) {
        return code;
      }
    }

    throw new ConflictException(
      "Could not generate a unique short code, please try again",
    );
  }
}
