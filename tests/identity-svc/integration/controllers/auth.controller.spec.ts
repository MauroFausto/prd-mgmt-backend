import "reflect-metadata";
import { generateKeyPairSync } from "node:crypto";
import { INestApplication } from "@nestjs/common";
import argon2 from "argon2";
import { PrismaClient } from "@prisma/client";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LoginUseCase } from "../../../../identity-svc/src/application/use-cases/login.use-case";
import { AuthController } from "../../../../identity-svc/src/presentation/controllers/auth.controller";

describe("AuthController integration", () => {
  let app: INestApplication | null = null;
  const keyPair = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const privateKey = keyPair.privateKey.export({ format: "pem", type: "pkcs1" });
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

  afterEach(async () => {
    if (app) {
      await app.close();
      app = null;
    }
  });

  it("returns access and refresh tokens for valid credentials", async () => {
    Reflect.defineMetadata("design:paramtypes", [LoginUseCase], AuthController);
    Reflect.defineMetadata("design:paramtypes", [PrismaClient], LoginUseCase);
    const passwordHash = await argon2.hash("pass");
    findUnique.mockResolvedValueOnce({
      id: "user-1",
      tenantId: "tenant-1",
      email: "admin@acme.com",
      passwordHash,
      status: "ACTIVE",
      userRoles: [{ role: { code: "admin" } }]
    });
    const moduleRef = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [LoginUseCase, { provide: PrismaClient, useValue: prisma }]
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const response = await request(app.getHttpServer()).post("/api/auth/login").send({
      email: "admin@acme.com",
      password: "pass"
    });

    expect(response.status).toBe(200);
    expect(response.body.accessToken).toBeTypeOf("string");
    expect(response.body.refreshToken).toBeTypeOf("string");
    expect(createSession).toHaveBeenCalledOnce();
  });

  it("returns 401 when credentials are missing", async () => {
    Reflect.defineMetadata("design:paramtypes", [LoginUseCase], AuthController);
    Reflect.defineMetadata("design:paramtypes", [PrismaClient], LoginUseCase);
    const moduleRef = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [LoginUseCase, { provide: PrismaClient, useValue: prisma }]
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();

    const response = await request(app.getHttpServer()).post("/api/auth/login").send({
      email: "admin@acme.com"
    });

    expect(response.status).toBe(401);
  });
});
