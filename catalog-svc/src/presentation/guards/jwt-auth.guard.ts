import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { validateJwt } from "@product-mgmt/shared";

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<{
      headers?: Record<string, string | string[] | undefined>;
      user?: unknown;
    }>();
    const authHeader = request.headers?.authorization;
    if (!authHeader || Array.isArray(authHeader) || !authHeader.startsWith("Bearer ")) {
      throw new UnauthorizedException("Missing bearer token");
    }
    const token = authHeader.slice("Bearer ".length);
    const publicKey = process.env.JWT_PUBLIC_KEY;
    if (!publicKey) {
      throw new UnauthorizedException("JWT public key is not configured");
    }
    request.user = validateJwt(token, publicKey);
    return true;
  }
}
