import { Module } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { PinoLoggerModule } from "@product-mgmt/shared";
import { ORDER_REPOSITORY } from "./application/repositories/order.repository";
import { STOCK_REPOSITORY } from "./application/repositories/stock.repository";
import { CancelOrderUseCase } from "./application/use-cases/cancel-order.use-case";
import { CompleteOrderUseCase } from "./application/use-cases/complete-order.use-case";
import { ListOrdersUseCase } from "./application/use-cases/list-orders.use-case";
import { PlaceOrderUseCase } from "./application/use-cases/place-order.use-case";
import { ShipmentTrackingSimulator } from "./application/services/shipment-tracking-simulator";
import { PrismaOrderRepository } from "./infrastructure/repositories/order.repository";
import { InMemoryStockRepository } from "./infrastructure/repositories/stock.repository";
import { OrdersController } from "./presentation/controllers/orders.controller";
import { ShipmentTrackingSseController } from "./presentation/sse/shipment-tracking.sse.controller";

@Module({
  imports: [PinoLoggerModule.forService("order-svc")],
  controllers: [OrdersController, ShipmentTrackingSseController],
  providers: [
    PrismaClient,
    PlaceOrderUseCase,
    ListOrdersUseCase,
    CompleteOrderUseCase,
    CancelOrderUseCase,
    ShipmentTrackingSimulator,
    PrismaOrderRepository,
    InMemoryStockRepository,
    {
      provide: ORDER_REPOSITORY,
      useExisting: PrismaOrderRepository
    },
    {
      provide: STOCK_REPOSITORY,
      useExisting: InMemoryStockRepository
    }
  ]
})
export class AppModule {}
