import { randomUUID } from "node:crypto";
import { DynamicModule, Module } from "@nestjs/common";
import { LoggerModule } from "nestjs-pino";

type HeaderValue = string | string[] | undefined;

@Module({})
export class PinoLoggerModule {
  static forService(serviceName: string): DynamicModule {
    return {
      module: PinoLoggerModule,
      imports: [
        LoggerModule.forRoot({
          pinoHttp: {
            level: process.env.LOG_LEVEL ?? "info",
            genReqId: (request, response) => {
              const correlationHeader = request.headers["x-correlation-id"] as HeaderValue;
              const correlationId =
                typeof correlationHeader === "string" && correlationHeader.length > 0
                  ? correlationHeader
                  : randomUUID();
              response.setHeader("x-correlation-id", correlationId);
              return correlationId;
            },
            customProps: (request) => ({
              serviceName,
              correlationId: request.id
            }),
            transport: process.env.LOKI_URL
              ? {
                  target: "pino-loki",
                  options: {
                    host: process.env.LOKI_URL,
                    labels: {
                      service: serviceName
                    }
                  }
                }
              : undefined
          }
        })
      ],
      exports: [LoggerModule]
    };
  }
}
