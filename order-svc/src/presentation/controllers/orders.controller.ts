import { Body, Controller, Get, Param, Post, Put, UseGuards } from "@nestjs/common";
import { CancelOrderUseCase } from "../../application/use-cases/cancel-order.use-case";
import { CompleteOrderUseCase } from "../../application/use-cases/complete-order.use-case";
import { ListOrdersUseCase } from "../../application/use-cases/list-orders.use-case";
import { PlaceOrderUseCase } from "../../application/use-cases/place-order.use-case";
import { JwtAuthGuard } from "../guards/jwt-auth.guard";

@Controller("api/orders")
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(
    private readonly placeOrderUseCase: PlaceOrderUseCase,
    private readonly listOrdersUseCase: ListOrdersUseCase,
    private readonly completeOrderUseCase: CompleteOrderUseCase,
    private readonly cancelOrderUseCase: CancelOrderUseCase
  ) {}

  @Post()
  place(
    @Body()
    body: {
      orderNumber: string;
      companyId: string;
      createdByUserId: string;
      deliveryAddressId: string;
      items: { skuId: string; quantity: number; unitPrice: number }[];
    }
  ) {
    return this.placeOrderUseCase.execute(body);
  }

  @Get()
  list() {
    return this.listOrdersUseCase.execute();
  }

  @Get(":id")
  getById(@Param("id") id: string) {
    return this.listOrdersUseCase.execute().then((orders) => orders.find((order) => order.id.toString() === id) ?? null);
  }

  @Put(":id/confirm")
  confirm(@Param("id") id: string) {
    return this.completeOrderUseCase.execute(id);
  }

  @Put(":id/cancel")
  cancel(@Param("id") id: string) {
    return this.cancelOrderUseCase.execute(id);
  }

  @Get(":id/tracking")
  tracking(@Param("id") id: string) {
    return { orderId: id, timeline: [] };
  }
}
