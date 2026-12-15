import { DeepPartial, ILike, MoreThanOrEqual, Repository } from "typeorm";
import { Link } from "./entities/link.entites.js";
import { Injectable } from "@nestjs/common";
import { DashboardStatsDto } from "./link.dto.js";

import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class LinkRepository {
  constructor(
    @InjectRepository(Link)
    private readonly repository: Repository<Link>,
  ) {}
  async create(data: DeepPartial<Link>) {
    const link = this.repository.create(data);
    return link;
  }

  async save(data: Link) {
    const link = await this.repository.save(data);
    return link;
  }

  async findByCode(code: string): Promise<Link | null> {
    const doc = await this.repository.findOne({
      where: { shortCode: code },
    });
    return doc;
  }
  async findById(linkId: string) {
    const doc = await this.repository.findOne({
      where: { id: linkId },
    });
    return doc;
  }

  async getStatusData(userId: string): Promise<DashboardStatsDto> {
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
        createdAt: MoreThanOrEqual(
          new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        ),
      },
    });

    return {
      totalLinks,
      totalClicks: Number(clicksResult.total),
      activeLinks,
      recentLinksCount,
    };
  }

  async getLinks(
    userId: string,
    search: string,
    limit: number = 10,
    page: number = 1,
    sortBy: string = "newest",
  ): Promise<Link[]> {
    const links = await this.repository.find({
      where: [
        {
          userId,
          originalUrl: ILike(`%${search}%`),
        },
        {
          userId,
          shortCode: ILike(`%${search}%`),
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

  async incrementClickAndFindByCode(shortCode: string) {
    const result = await this.repository
      .createQueryBuilder()
      .update(Link)
      .set({
        clickCount: () => '"click_count" + 1',
        lastClickedAt: new Date(),
      })
      .where("short_code = :shortCode", { shortCode })
      .returning("*")
      .execute();

    const row = result.raw?.[0];
    if (!row) return null;

    return {
      id: row.id as string,
      shortCode: row.short_code as string,
      originalUrl: row.original_url as string,
      clickCount: Number(row.click_count),
      lastClickedAt: row.last_clicked_at,
    };
  }
  async deleteLinkById(linkId: string): Promise<void> {
    await this.repository.delete({ id: linkId });
  }
}
