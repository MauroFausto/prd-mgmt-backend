import { BadRequestException } from "@nestjs/common";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { RequestCompanyAccountUseCase } from "../../../../customer-svc/src/application/use-cases/request-company-account.use-case";

describe("RequestCompanyAccountUseCase", () => {
  const create = vi.fn();
  const prisma = {
    customerCompany: {
      create
    }
  } as never;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates a company request with pending approval status", async () => {
    const useCase = new RequestCompanyAccountUseCase(prisma);
    create.mockResolvedValueOnce({
      id: "company-1",
      tenantId: "tenant-1",
      legalName: "ACME LTDA",
      taxId: "12.345.678/0001-90",
      status: "PENDING_APPROVAL"
    });

    const result = await useCase.execute({
      tenantId: "tenant-1",
      legalName: "ACME LTDA",
      taxId: "12.345.678/0001-90"
    });

    expect(result.status).toBe("PENDING_APPROVAL");
  });

  it("throws when taxId is missing", async () => {
    const useCase = new RequestCompanyAccountUseCase(prisma);

    await expect(
      useCase.execute({
        tenantId: "tenant-1",
        legalName: "ACME LTDA",
        taxId: ""
      })
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
