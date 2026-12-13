import { Module } from "@nestjs/common";
import { Link } from "./entities/link.entites";
import { TypeOrmModule } from "@nestjs/typeorm";
import { LinkController } from "./link.controller";
import { LinkService } from "./link.service";

@Module({
  imports: [TypeOrmModule.forFeature([Link])],
  providers: [LinkService],
  exports: [],
  controllers: [LinkController],
})
export class LinkModule {}
