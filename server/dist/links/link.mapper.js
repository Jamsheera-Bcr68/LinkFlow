"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinkMapper = void 0;
class LinkMapper {
    static toLinkDto(link, baseUrl) {
        return {
            id: link.id,
            originalUrl: link.originalUrl,
            shortCode: link.shortCode,
            shortUrl: `${baseUrl}/${link.shortCode}`,
            createdAt: new Date(link.createdAt).toISOString(),
            clicks: link.clickCount,
            status: link.isActive ? "active" : "inactive",
            title: link.title ?? undefined,
        };
    }
}
exports.LinkMapper = LinkMapper;
//# sourceMappingURL=link.mapper.js.map