import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UnauthorizedException,
} from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { RegisterDto } from "./auth.dto.js";
import { LoginDto } from "./auth.dto.js";
import { messages } from "../constants/messages.js";
import { Request } from "express";

type AuthenticatedRequest = Request & { email: string; userId: string };

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("signup")
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() data: RegisterDto) {
    return {
      message: messages.success.SIGNUP_SUCCESS,
      data: await this.authService.register(data),
    };
  }

  @Post("login")
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDto) {
    return {
      message: messages.success.LOGIN_SUCCESS,
      data: await this.authService.login(loginDto),
    };
  }

  @Post("logout")
  @HttpCode(HttpStatus.OK)
  async logout(@Req() req: AuthenticatedRequest) {
    const user = req.user;
    if (!user) throw new UnauthorizedException(messages.error.UNAUTHERISED);
    console.log("from loqout controller", user.email, user.userId);
    await this.authService.logout(user.email, user.userId);

    return { message: messages.success.LOGOUT_SUCCESS };
  }
}
