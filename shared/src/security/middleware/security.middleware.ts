import { INestApplication } from "@nestjs/common";

export function applySecurityMiddleware(app: INestApplication): void {
  app.enableCors({
    origin: [/^http:\/\/localhost:\d+$/],
    credentials: true
  });
}
