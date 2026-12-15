import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule} from './app/app.module.js'

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
console.log('from app module');

  const allowedOrigins = [
    'http://localhost:5173',
    process.env.FRONTEND_URL,
  ].filter((origin): origin is string => Boolean(origin));

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') ?? Number(process.env.PORT) ?? 3000;

  await app.listen(port);
  console.log(`LinkFlow API running on http://localhost:${port}`);
}

bootstrap();