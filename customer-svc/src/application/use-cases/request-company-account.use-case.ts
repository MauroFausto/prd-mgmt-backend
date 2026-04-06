import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { CustomerCompany } from "../../domain/entities/customer-company.entity";

type CustomerCompanyDelegate = {
  create(args: unknown): Promise<{ id: string; tenantId: string; legalName: string; taxId: string; status: string }>;
};

export type RequestCompanyAccountInput = { tenantId: string; legalName: string; taxId: string };

export type RequestCompanyAccountOutput = {
  id: string;
  tenantId: string;
  legalName: string;
  taxId: string;
  status: string;
};

@Injectable()
export class RequestCompanyAccountUseCase {
  constructor(@Inject(PrismaClient) private readonly prisma: PrismaClient) {}

  private get customerCompanyDelegate(): CustomerCompanyDelegate {
    return (this.prisma as unknown as { customerCompany: CustomerCompanyDelegate }).customerCompany;
  }

  async execute(input: RequestCompanyAccountInput): Promise<RequestCompanyAccountOutput> {
    if (!input.tenantId || !input.legalName || !input.taxId) {
      throw new BadRequestException("tenantId, legalName and taxId are required");
    }
    const company = CustomerCompany.create(input);
    return this.customerCompanyDelegate.create({
      data: {
        tenantId: input.tenantId,
        legalName: input.legalName,
        taxId: input.taxId,
        status: company.status
      },
      select: {
        id: true,
        tenantId: true,
        legalName: true,
        taxId: true,
        status: true
      }
    });
  }
}
