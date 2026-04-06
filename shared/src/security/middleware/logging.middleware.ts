import { Injectable, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";
import pinoHttp from "pino-http";

@Injectable()
export class RequestLoggingMiddleware implements NestMiddleware {
  private readonly logger = pinoHttp({
    level: process.env.LOG_LEVEL ?? "info",
    customProps: (request) => ({
      serviceName: process.env.SERVICE_NAME ?? "unknown-service",
      correlationId: (request as Request & { id?: string }).id
    })
  });

  use(request: Request, response: Response, next: NextFunction): void {
    this.logger(request, response, next);
  }
}
