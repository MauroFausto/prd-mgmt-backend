import { Inject, Injectable, InternalServerErrorException, UnauthorizedException } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import argon2 from "argon2";
import jwt from "jsonwebtoken";

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
};

type UserRecord = {
  id: string;
  tenantId: string;
  email: string;
  passwordHash: string;
  status: string;
  userRoles: Array<{
    role: {
      code: string;
    };
  }>;
};

type UserDelegate = {
  findUnique(args: unknown): Promise<UserRecord | null>;
};

type AuthSessionDelegate = {
  create(args: unknown): Promise<unknown>;
};

@Injectable()
export class LoginUseCase {
  constructor(@Inject(PrismaClient) private readonly prisma: PrismaClient) {}

  private get userDelegate(): UserDelegate {
    return (this.prisma as unknown as { user: UserDelegate }).user;
  }

  private get authSessionDelegate(): AuthSessionDelegate {
    return (this.prisma as unknown as { authSession: AuthSessionDelegate }).authSession;
  }

  async execute(request: LoginRequest): Promise<LoginResponse> {
    if (!request.email || !request.password) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const user = await this.userDelegate.findUnique({
      where: { email: request.email.toLowerCase() },
      include: {
        userRoles: {
          include: {
            role: true
          }
        }
      }
    });
    if (!user || user.status !== "ACTIVE") {
      throw new UnauthorizedException("Invalid credentials");
    }

    const isPasswordValid = await argon2.verify(user.passwordHash, request.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const privateKey = process.env.JWT_PRIVATE_KEY;
    if (!privateKey) {
      throw new InternalServerErrorException("JWT private key is not configured");
    }

    const roles = user.userRoles.map((userRole) => userRole.role.code);
    const accessTokenTtl = (process.env.JWT_ACCESS_TTL ?? "15m") as jwt.SignOptions["expiresIn"];
    const refreshTokenTtl = (process.env.JWT_REFRESH_TTL ?? "7d") as jwt.SignOptions["expiresIn"];
    const accessToken = jwt.sign(
      {
        sub: user.id,
        tenantId: user.tenantId,
        roles
      },
      privateKey,
      {
        algorithm: "RS256",
        expiresIn: accessTokenTtl
      }
    );

    const refreshToken = jwt.sign(
      {
        sub: user.id,
        tenantId: user.tenantId,
        roles,
        tokenType: "refresh"
      },
      privateKey,
      {
        algorithm: "RS256",
        expiresIn: refreshTokenTtl
      }
    );

    const refreshTokenHash = await argon2.hash(refreshToken);
    await this.authSessionDelegate.create({
      data: {
        userId: user.id,
        refreshTokenHash,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      }
    });

    return {
      accessToken,
      refreshToken
    };
  }
}
