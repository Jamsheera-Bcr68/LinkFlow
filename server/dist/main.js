"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app/app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    console.log('from app module');
    const allowedOrigins = [
        'http://localhost:5173',
        process.env.FRONTEND_URL,
    ].filter((origin) => Boolean(origin));
    app.enableCors({
        origin: allowedOrigins,
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const configService = app.get(config_1.ConfigService);
    const port = configService.get('PORT') ?? Number(process.env.PORT) ?? 3000;
    await app.listen(port);
    console.log(`LinkFlow API running on http://localhost:${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map