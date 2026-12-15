import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./entities/user.entities.js";

export interface CreateUserInput {
  fullName: string;
  email: string;
  passwordHash: string;
}

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.repository.findOne({
      where: { email: email.trim().toLowerCase() },
    });
  }
  async findById(id: string): Promise<User | null> {
    return this.repository.findOne({
      where: { id: id.trim().toLowerCase() },
    });
  }

  async create(data: CreateUserInput): Promise<User> {
    const user = this.repository.create({
      fullName: data.fullName.trim(),
      email: data.email.trim().toLowerCase(),
      passwordHash: data.passwordHash,
    });

    return this.repository.save(user);
  }
}
