import { Module } from "@nestjs/common";
import { Link } from "./entities/link.entites";
import { TypeOrmModule } from "@nestjs/typeorm";
import { LinkController } from "./link.controller";
import { LinkService } from "./link.service";

import { UsersModule } from "../users/user.module";
import { LinkRepository } from "./link.repository";

@Module({
  imports: [TypeOrmModule.forFeature([Link]),UsersModule],
  providers: [LinkService,LinkRepository],
  exports: [],
  controllers: [LinkController],
})
export class LinkModule {}
