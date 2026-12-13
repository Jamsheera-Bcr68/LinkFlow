import { JwtService } from "@nestjs/jwt";
import { UsersService } from "../users/user.service";
import { RegisterDto } from "./auth.dto";
import { LoginDto } from "./auth.dto";
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    register(registerDto: RegisterDto): Promise<{
        accessToken: string;
        user: {
            id: string;
            fullName: string;
            email: string;
        };
    }>;
    login(loginDto: LoginDto): Promise<{
        accessToken: string;
        user: {
            id: string;
            fullName: string;
            email: string;
        };
    }>;
    private signToken;
    logout(email: string, userId: string): Promise<{
        message: string;
    }>;
}
