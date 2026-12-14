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
exports.LinkController = void 0;
const common_1 = require("@nestjs/common");
const link_dto_1 = require("./link.dto");
const link_service_1 = require("./link.service");
const messages_1 = require("../constants/messages");
const common_2 = require("@nestjs/common");
let LinkController = class LinkController {
    _linkService;
    constructor(_linkService) {
        this._linkService = _linkService;
    }
    async createLink(linkDto, req) {
        const user = req.user;
        console.log("userFrom linkcontroller", user);
        if (!user)
            throw new common_1.UnauthorizedException(messages_1.messages.error.UNAUTHERISED);
        const newLink = await this._linkService.createLink(user.userId, linkDto);
        return {
            message: messages_1.messages.success.LINK_CREATED,
            newLink,
        };
    }
    async getDashboarData(req) {
        const user = req.user;
        if (!user)
            throw new common_1.UnauthorizedException(messages_1.messages.error.UNAUTHERISED);
        const data = await this._linkService.dashboardData(user.userId);
        return data;
    }
    async getRedirectUrl(shortCode) {
        console.log("from redirect method", shortCode);
        if (!shortCode)
            throw new common_1.BadRequestException(messages_1.messages.error.NOT_FOUND("Shorcode"));
        const originalUrl = await this._linkService.getOriginalUrl(shortCode);
        return {
            message: messages_1.messages.success.ITEM_FETCHED("Original Url"),
            originalUrl,
        };
    }
    async getAllLinks(search, page, limit, sortBy, req) {
        const user = req.user;
        if (!user)
            throw new common_1.UnauthorizedException(messages_1.messages.error.UNAUTHERISED);
        const data = await this._linkService.getAllLinks(user.userId, search, parseInt(page), parseInt(limit), sortBy);
        return { message: messages_1.messages.success.ITEM_FETCHED("Links"), ...data };
    }
};
exports.LinkController = LinkController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [link_dto_1.CreateLinkDto, Object]),
    __metadata("design:returntype", Promise)
], LinkController.prototype, "createLink", null);
__decorate([
    (0, common_1.Get)("dashboard"),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LinkController.prototype, "getDashboarData", null);
__decorate([
    (0, common_1.Get)("redirect/:shortCode"),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)("shortCode")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LinkController.prototype, "getRedirectUrl", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_2.Query)("search")),
    __param(1, (0, common_2.Query)("page")),
    __param(2, (0, common_2.Query)("limit")),
    __param(3, (0, common_2.Query)("sortBy")),
    __param(4, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], LinkController.prototype, "getAllLinks", null);
exports.LinkController = LinkController = __decorate([
    (0, common_1.Controller)("links"),
    __metadata("design:paramtypes", [link_service_1.LinkService])
], LinkController);
//# sourceMappingURL=link.controller.js.map