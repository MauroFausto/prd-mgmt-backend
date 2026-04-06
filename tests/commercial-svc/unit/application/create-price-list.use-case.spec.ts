import { BadRequestException } from "@nestjs/common";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CreatePriceListUseCase } from "../../../../commercial-svc/src/application/use-cases/create-price-list.use-case";

describe("CreatePriceListUseCase", () => {
  const create = vi.fn();
  const prisma = {
    priceList: {
      create
    }
  } as never;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates a price list with the provided code", async () => {
    const useCase = new CreatePriceListUseCase(prisma);
    create.mockResolvedValueOnce({
      id: "pl-1",
      companyId: "company-1",
      code: "B2B-STD",
      currencyCode: "BRL"
    });

    const result = await useCase.execute({
      companyId: "company-1",
      code: "B2B-STD",
      currencyCode: "BRL"
    });

    expect(result.code).toBe("B2B-STD");
  });

  it("throws when code is empty", async () => {
    const useCase = new CreatePriceListUseCase(prisma);

    await expect(
      useCase.execute({
        companyId: "company-1",
        code: "",
        currencyCode: "BRL"
      })
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
