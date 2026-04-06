import { Module } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { PinoLoggerModule } from "@product-mgmt/shared";
import { LoginUseCase } from "./application/use-cases/login.use-case";
import { AuthController } from "./presentation/controllers/auth.controller";

@Module({
  imports: [PinoLoggerModule.forService("identity-svc")],
  controllers: [AuthController],
  providers: [PrismaClient, LoginUseCase]
})
export class AppModule {}
