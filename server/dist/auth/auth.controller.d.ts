import { AuthService } from "./auth.service";
import { RegisterDto } from "./auth.dto";
import { LoginDto } from "./auth.dto";
import { Request } from "express";
type AuthenticatedRequest = Request & {
    email: string;
    userId: string;
};
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(data: RegisterDto): Promise<{
        message: string;
        data: {
            accessToken: string;
            user: {
                id: string;
                fullName: string;
                email: string;
            };
        };
    }>;
    login(loginDto: LoginDto): Promise<{
        message: string;
        data: {
            accessToken: string;
            user: {
                id: string;
                fullName: string;
                email: string;
            };
        };
    }>;
    logout(req: AuthenticatedRequest): Promise<{
        message: string;
    }>;
}
export {};
