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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinkRepository = void 0;
const typeorm_1 = require("typeorm");
const link_entites_1 = require("./entities/link.entites");
const common_1 = require("@nestjs/common");
const typeorm_2 = require("@nestjs/typeorm");
let LinkRepository = class LinkRepository {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async create(data) {
        const link = this.repository.create(data);
        return link;
    }
    async save(data) {
        const link = await this.repository.save(data);
        return link;
    }
    async findByCode(code) {
        const doc = await this.repository.findOne({
            where: { shortCode: code },
        });
        return doc;
    }
    async getStatusData(userId) {
        const totalLinks = await this.repository.count({
            where: { userId },
        });
        const clicksResult = await this.repository
            .createQueryBuilder("link")
            .select("COALESCE(SUM(link.clickCount), 0)", "total")
            .where("link.userId = :userId", { userId })
            .getRawOne();
        const activeLinks = await this.repository.count({
            where: {
                userId,
                isActive: true,
            },
        });
        const recentLinksCount = await this.repository.count({
            where: {
                userId,
                createdAt: (0, typeorm_1.MoreThanOrEqual)(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)),
            },
        });
        return {
            totalLinks,
            totalClicks: Number(clicksResult.total),
            activeLinks,
            recentLinksCount,
        };
    }
    async getLinks(userId, search, limit = 10, page = 1, sortBy = "newest") {
        const links = await this.repository.find({
            where: [
                {
                    userId,
                    originalUrl: (0, typeorm_1.ILike)(`%${search}%`),
                },
                {
                    userId,
                    shortCode: (0, typeorm_1.ILike)(`%${search}%`),
                },
            ],
            order: {
                createdAt: sortBy === "oldest" ? "ASC" : "DESC",
            },
            skip: (page - 1) * limit,
            take: limit,
        });
        return links;
    }
    async incrementClickAndFindByCode(shortCode) {
        const result = await this.repository
            .createQueryBuilder()
            .update(link_entites_1.Link)
            .set({
            clickCount: () => '"click_count" + 1',
            lastClickedAt: new Date(),
        })
            .where("short_code = :shortCode", { shortCode })
            .returning("*")
            .execute();
        const row = result.raw?.[0];
        if (!row)
            return null;
        return {
            id: row.id,
            shortCode: row.short_code,
            originalUrl: row.original_url,
            clickCount: Number(row.click_count),
            lastClickedAt: row.last_clicked_at,
        };
    }
};
exports.LinkRepository = LinkRepository;
exports.LinkRepository = LinkRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(link_entites_1.Link)),
    __metadata("design:paramtypes", [typeorm_1.Repository])
], LinkRepository);
//# sourceMappingURL=link.repository.js.map