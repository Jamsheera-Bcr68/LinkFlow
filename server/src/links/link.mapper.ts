import { ConfigService } from "@nestjs/config";
import { Link } from "./entities/link.entites.js";
import { LinkDto } from "./link.dto.js";

export class LinkMapper {

static  toLinkDto(link: Link,baseUrl:string): LinkDto {
  
    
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
