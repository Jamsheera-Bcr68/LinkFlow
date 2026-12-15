import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { NextFunction, Request, Response } from "express";
import { AuthUserPayload } from "../types/express.js";

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async use(req: Request, _res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new UnauthorizedException(
        "Missing or invalid authorization header",
      );
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      throw new UnauthorizedException("Access token is missing");
    }

    try {
      const secret =
        this.configService.get<string>("JWT_ACCESS_SECRET") ||
        this.configService.get<string>("JWT_SECRET") ||
        "LinkFlow-admin";

      const payload = await this.jwtService.verifyAsync<AuthUserPayload>(
        token,
        { secret },
      );
      console.log("payload", payload);
      req.user = { userId: payload.userId, email: payload.email };
      next();
    } catch {
      throw new UnauthorizedException("Invalid or expired access token");
    }
  }
}
