import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from "@nestjs/common";
import { AuthModule } from "../auth/auth.module.js";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthMiddleware } from "../auth/auth.middlewere.js";
import { LinkModule } from "../links/link.module.js";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: "postgres",
        url: configService.get<string>("DATABASE_URL"),
        autoLoadEntities: true,
        synchronize: configService.get<string>("NODE_ENV")==='development',
        ssl: {
          rejectUnauthorized: false,
        },
      }),
    }),
    AuthModule,
    LinkModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .exclude(
        { path: "auth/login", method: RequestMethod.POST },
        { path: "auth/signup", method: RequestMethod.POST },
        { path: "links/redirect/:shortCode", method: RequestMethod.GET },
      )
      .forRoutes("links", "dashboard", "auth/logout");
  }
}
