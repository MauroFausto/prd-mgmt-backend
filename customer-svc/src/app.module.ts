import { Module } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { PinoLoggerModule } from "@product-mgmt/shared";
import { RequestCompanyAccountUseCase } from "./application/use-cases/request-company-account.use-case";
import { CustomerCompaniesController } from "./presentation/controllers/customer-companies.controller";

@Module({
  imports: [PinoLoggerModule.forService("customer-svc")],
  controllers: [CustomerCompaniesController],
  providers: [PrismaClient, RequestCompanyAccountUseCase]
})
export class AppModule {}
