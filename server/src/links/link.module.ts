import { Module } from "@nestjs/common";
import { Link } from "./entities/link.entites.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { LinkController } from "./link.controller.js";
import { LinkService } from "./link.service.js";

import { UsersModule } from "../users/user.module.js";
import { LinkRepository } from "./link.repository.js";

@Module({
  imports: [TypeOrmModule.forFeature([Link]),UsersModule],
  providers: [LinkService,LinkRepository],
  exports: [],
  controllers: [LinkController],
})
export class LinkModule {}
