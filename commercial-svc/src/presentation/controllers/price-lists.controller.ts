import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "@product-mgmt/shared";
import { CreatePriceListUseCase } from "../../application/use-cases/create-price-list.use-case";

@Controller("api/price-lists")
@UseGuards(JwtAuthGuard)
export class PriceListsController {
  constructor(private readonly createPriceListUseCase: CreatePriceListUseCase) {}

  @Post()
  create(@Body() body: { companyId: string; code: string; currencyCode: string }) {
    return this.createPriceListUseCase.execute(body);
  }
}
