import { Repository } from "typeorm";
import { Link } from "./entities/link.entites";
import { Injectable } from "@nestjs/common";
import { CreateLinkDto } from "./link.dto";

@Injectable()
export class LinkRepository {
  constructor(private readonly repository: Repository<Link>) {}
  async create(data: CreateLinkDto) {
    const link = this.repository.create(data);
    return link;
  }
}
