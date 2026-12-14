"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinkService = void 0;
const common_1 = require("@nestjs/common");
const link_repository_1 = require("./link.repository");
const link_mapper_1 = require("./link.mapper");
const config_1 = require("@nestjs/config");
const node_crypto_1 = require("node:crypto");
const messages_1 = require("../constants/messages");
const user_service_1 = require("../users/user.service");
let LinkService = class LinkService {
    linkRepository;
    configService;
    userService;
    constructor(linkRepository, configService, userService) {
        this.linkRepository = linkRepository;
        this.configService = configService;
        this.userService = userService;
    }
    async createLink(userId, linkDto) {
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
        const baseUrl = this.configService.get("FRONTEND_URL") ?? "http://localhost:5173";
        return link_mapper_1.LinkMapper.toLinkDto(saved, baseUrl);
    }
    normalizeUrl(rawUrl) {
        const trimmed = rawUrl.trim();
        let parsed;
        try {
            parsed = new URL(trimmed);
        }
        catch {
            throw new common_1.BadRequestException("Please enter a valid URL");
        }
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
            throw new common_1.BadRequestException("Only http and https URLs are allowed");
        }
        return parsed.toString();
    }
    async generateUniqueShortCode(length = 7) {
        const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        for (let attempt = 0; attempt < 5; attempt++) {
            const bytes = (0, node_crypto_1.randomBytes)(length);
            let code = "";
            for (let i = 0; i < length; i++) {
                code += alphabet[bytes[i] % alphabet.length];
            }
            const exists = await this.linkRepository.findByCode(code);
            if (!exists) {
                return code;
            }
        }
        throw new common_1.ConflictException(messages_1.messages.error.SHORT_LINK_CONFLICT);
    }
    async dashboardData(userId) {
        const user = await this.userService.findById(userId);
        if (!user)
            throw new common_1.UnauthorizedException(messages_1.messages.error.UNAUTHERISED);
        const status = await this.linkRepository.getStatusData(userId);
        const { links } = await this.getAllLinks(userId, "", 1, 10, "newest");
        return { stats: status, links };
    }
    async getOriginalUrl(shorCode) {
        const link = await this.linkRepository.incrementClickAndFindByCode(shorCode);
        if (!link) {
            throw new common_1.NotFoundException(messages_1.messages.error.NOT_FOUND("Link Details"));
        }
        return link.originalUrl;
    }
    async getAllLinks(userId, search = "", page = 1, limit = 10, sortBy) {
        const docs = await this.linkRepository.getLinks(userId, search, limit, page, sortBy);
        const baseUrl = this.configService.get("FRONTEND_URL") ?? "http://localhost:5173";
        const dtoList = docs.map((d) => link_mapper_1.LinkMapper.toLinkDto(d, baseUrl));
        const docCount = (await this.linkRepository.getStatusData(userId))
            .totalLinks;
        return { links: dtoList, totalDocs: docCount };
    }
};
exports.LinkService = LinkService;
exports.LinkService = LinkService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [link_repository_1.LinkRepository,
        config_1.ConfigService,
        user_service_1.UsersService])
], LinkService);
//# sourceMappingURL=link.service.js.map