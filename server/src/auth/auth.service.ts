import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { UsersService } from "../users/user.service.js";
import { RegisterDto } from "./auth.dto.js";
import { LoginDto } from "./auth.dto.js";
import { messages } from "../constants/messages.js";

const SALT_ROUNDS = 10;

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const normalizedEmail = registerDto.email.trim().toLowerCase();
    console.log("register data", registerDto);

    const existingUser = await this.usersService.findByEmail(normalizedEmail);
    if (existingUser) {
      throw new ConflictException("An account with this email already exists.");
    }

    const passwordHash = await bcrypt.hash(registerDto.password, SALT_ROUNDS);

    const user = await this.usersService.create({
      fullName: registerDto.fullName.trim(),
      email: normalizedEmail,
      passwordHash,
    });

    const accessToken = await this.signToken(user.id, user.email);

    return {
      accessToken,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
      },
    };
  }

  async login(loginDto: LoginDto) {
    const normalizedEmail = loginDto.email.trim().toLowerCase();

    const user = await this.usersService.findByEmail(normalizedEmail);
    if (!user) {
      throw new UnauthorizedException("Invalid email or password.");
    }

    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      user.passwordHash,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException("Invalid email or password.");
    }

    const accessToken = await this.signToken(user.id, user.email);

    return {
      accessToken,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
      },
    };
  }

  private async signToken(userId: string, email: string): Promise<string> {
    return this.jwtService.signAsync({
     userId,
      email,
    });
  }

  async logout(email: string, userId: string) {
    const user = await this.usersService.findByEmail(email);
   
    
    if (!user) throw new UnauthorizedException(messages.error.UNAUTHERISED);

    return { message: messages.success.LOGOUT_SUCCESS };
  }
}
