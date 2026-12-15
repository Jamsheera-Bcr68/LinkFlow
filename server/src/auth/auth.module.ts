import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller.js";
import { JwtModule } from "@nestjs/jwt";

import { AuthService } from "./auth.service.js";
import { UsersModule } from "../users/user.module.js";
import { ConfigService } from "@nestjs/config";

@Module({
  imports: [
    UsersModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>("JWT_SECRET"),
        signOptions: { expiresIn: "1d" },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [JwtModule],
})
export class AuthModule {}
