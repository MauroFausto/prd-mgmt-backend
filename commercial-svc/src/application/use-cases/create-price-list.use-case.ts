import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { PriceList } from "../../domain/entities/price-list.entity";

type PriceListDelegate = {
  create(args: unknown): Promise<{ id: string; companyId: string; code: string; currencyCode: string }>;
};

export type CreatePriceListInput = { companyId: string; code: string; currencyCode: string };

export type CreatePriceListOutput = {
  id: string;
  companyId: string;
  code: string;
  currencyCode: string;
};

@Injectable()
export class CreatePriceListUseCase {
  constructor(@Inject(PrismaClient) private readonly prisma: PrismaClient) {}

  private get priceListDelegate(): PriceListDelegate {
    return (this.prisma as unknown as { priceList: PriceListDelegate }).priceList;
  }

  async execute(input: CreatePriceListInput): Promise<CreatePriceListOutput> {
    if (!input.companyId || !input.code || !input.currencyCode) {
      throw new BadRequestException("companyId, code and currencyCode are required");
    }
    PriceList.create(input);
    return this.priceListDelegate.create({
      data: {
        companyId: input.companyId,
        code: input.code,
        currencyCode: input.currencyCode,
        validFrom: new Date()
      },
      select: {
        id: true,
        companyId: true,
        code: true,
        currencyCode: true
      }
    });
  }
}
