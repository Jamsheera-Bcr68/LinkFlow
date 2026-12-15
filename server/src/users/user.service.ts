import { Injectable } from '@nestjs/common';
import { CreateUserInput, UsersRepository } from './users.repository.js';
import { User } from './entities/user.entities.js';
@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findByEmail(email);
  }

  async findById(id:string):Promise<User|null>{
    return this.usersRepository.findById(id)
  }

  async create(data: CreateUserInput): Promise<User> {
    return this.usersRepository.create(data);
  }
}