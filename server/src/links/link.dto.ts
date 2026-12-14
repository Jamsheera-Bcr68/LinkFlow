import {
  IsNotEmpty,
  IsString,
  IsUrl,
  IsOptional,
  MaxLength,
  IsDateString,
} from "class-validator";

export class CreateLinkDto {
  @IsNotEmpty()
  @IsString()
  @IsUrl({
    protocols: ["http", "https"],
    require_protocol: true,
  })
  originalUrl: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @IsOptional()
  @IsDateString()
  expiresAt?: string;
}

export class DashboardStatsDto {
  totalLinks: number;
  totalClicks: number;
  activeLinks: number;
  recentLinksCount: number;
}
export interface LinkDto {
  id: string;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  createdAt: string;
  clicks: number;
  status: "active" | "inactive";
  title?: string;
}

export interface DashBoardData {
  stats: DashboardStatsDto;
  links: LinkDto[];
}
