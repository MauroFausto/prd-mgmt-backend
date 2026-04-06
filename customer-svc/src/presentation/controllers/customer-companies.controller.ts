import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "@product-mgmt/shared";
import { RequestCompanyAccountUseCase } from "../../application/use-cases/request-company-account.use-case";

@Controller("api/customer-account-requests")
@UseGuards(JwtAuthGuard)
export class CustomerCompaniesController {
  constructor(private readonly requestCompanyAccountUseCase: RequestCompanyAccountUseCase) {}

  @Post()
  request(@Body() body: { tenantId: string; legalName: string; taxId: string }) {
    return this.requestCompanyAccountUseCase.execute(body);
  }
}
