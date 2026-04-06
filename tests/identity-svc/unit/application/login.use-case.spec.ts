import { generateKeyPairSync } from "node:crypto";
import { UnauthorizedException } from "@nestjs/common";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LoginUseCase } from "../../../../identity-svc/src/application/use-cases/login.use-case";

describe("LoginUseCase", () => {
  const keyPair = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const privateKey = keyPair.privateKey.export({ format: "pem", type: "pkcs1" });
  const publicKey = keyPair.publicKey.export({ format: "pem", type: "pkcs1" });

  const findUnique = vi.fn();
  const createSession = vi.fn();
  const prisma = {
    user: {
      findUnique
    },
    authSession: {
      create: createSession
    }
  } as never;

  beforeEach(() => {
    vi.clearAllMocks();
    process.env.JWT_PRIVATE_KEY = String(privateKey);
  });

  it("returns signed JWT tokens when credentials are valid", async () => {
    const useCase = new LoginUseCase(prisma);
    const passwordHash = await argon2.hash("pass1234");
    findUnique.mockResolvedValueOnce({
      id: "user-1",
      tenantId: "tenant-1",
      email: "admin@acme.com",
      passwordHash,
      status: "ACTIVE",
      userRoles: [{ role: { code: "admin" } }]
    });

    const result = await useCase.execute({ email: "admin@acme.com", password: "pass1234" });
    const payload = jwt.verify(result.accessToken, String(publicKey), {
      algorithms: ["RS256"]
    }) as jwt.JwtPayload;
    expect(payload.sub).toBe("user-1");
    expect(payload.tenantId).toBe("tenant-1");
    expect(Array.isArray(payload.roles)).toBe(true);
    expect(createSession).toHaveBeenCalledOnce();
  });

  it("throws unauthorized when password is missing", async () => {
    const useCase = new LoginUseCase(prisma);

    await expect(useCase.execute({ email: "admin@acme.com", password: "" })).rejects.toBeInstanceOf(
      UnauthorizedException
    );
  });

  it("throws unauthorized when password does not match", async () => {
    const useCase = new LoginUseCase(prisma);
    const otherPasswordHash = await argon2.hash("correct-password");
    findUnique.mockResolvedValueOnce({
      id: "user-1",
      tenantId: "tenant-1",
      email: "admin@acme.com",
      passwordHash: otherPasswordHash,
      status: "ACTIVE",
      userRoles: []
    });

    await expect(
      useCase.execute({
        email: "admin@acme.com",
        password: "wrong"
      })
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
