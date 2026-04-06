import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module";
import { applySecurityMiddleware, GlobalExceptionFilter } from "@product-mgmt/shared";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  applySecurityMiddleware(app);
  app.useGlobalFilters(new GlobalExceptionFilter());
  const swaggerConfig = new DocumentBuilder().setTitle("Integration Service").setVersion("1.0.0").build();
  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup("api/docs", app, swaggerDocument);
  app.getHttpAdapter().get("/", (_req, res) => {
    res.redirect("/api/docs");
  });
  await app.listen(Number(process.env.PORT ?? 3000));
}

bootstrap();
