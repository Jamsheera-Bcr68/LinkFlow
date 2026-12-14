import { Repository } from "typeorm";
import { User } from "./entities/user.entities";
export interface CreateUserInput {
    fullName: string;
    email: string;
    passwordHash: string;
}
export declare class UsersRepository {
    private readonly repository;
    constructor(repository: Repository<User>);
    findByEmail(email: string): Promise<User | null>;
    findById(id: string): Promise<User | null>;
    create(data: CreateUserInput): Promise<User>;
}
