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
exports.Link = void 0;
const typeorm_1 = require("typeorm");
let Link = class Link {
    id;
    userId;
    originalUrl;
    shortCode;
    title;
    description;
    isActive;
    expiresAt;
    clickCount;
    lastClickedAt;
    createdAt;
    updatedAt;
};
exports.Link = Link;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)("uuid"),
    __metadata("design:type", String)
], Link.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ name: "user_id", type: "uuid" }),
    __metadata("design:type", String)
], Link.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "original_url", type: "text" }),
    __metadata("design:type", String)
], Link.prototype, "originalUrl", void 0);
__decorate([
    (0, typeorm_1.Index)({ unique: true }),
    (0, typeorm_1.Column)({ name: "short_code", type: "varchar", length: 20 }),
    __metadata("design:type", String)
], Link.prototype, "shortCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "title", type: "varchar", length: 150, nullable: true }),
    __metadata("design:type", Object)
], Link.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "description", type: "text", nullable: true }),
    __metadata("design:type", Object)
], Link.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "is_active", type: "boolean", default: true }),
    __metadata("design:type", Boolean)
], Link.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "expires_at", type: "timestamptz", nullable: true }),
    __metadata("design:type", Object)
], Link.prototype, "expiresAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "click_count", type: "integer", default: 0 }),
    __metadata("design:type", Number)
], Link.prototype, "clickCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "last_clicked_at", type: "timestamptz", nullable: true }),
    __metadata("design:type", Object)
], Link.prototype, "lastClickedAt", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: "created_at", type: "timestamptz" }),
    __metadata("design:type", Date)
], Link.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: "updated_at", type: "timestamptz" }),
    __metadata("design:type", Date)
], Link.prototype, "updatedAt", void 0);
exports.Link = Link = __decorate([
    (0, typeorm_1.Entity)("links")
], Link);
//# sourceMappingURL=link.entites.js.map