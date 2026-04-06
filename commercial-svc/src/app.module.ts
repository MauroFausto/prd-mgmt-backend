import { Module } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { PinoLoggerModule } from "@product-mgmt/shared";
import { CreatePriceListUseCase } from "./application/use-cases/create-price-list.use-case";
import { PriceListsController } from "./presentation/controllers/price-lists.controller";

@Module({
  imports: [PinoLoggerModule.forService("commercial-svc")],
  controllers: [PriceListsController],
  providers: [PrismaClient, CreatePriceListUseCase]
})
export class AppModule {}
