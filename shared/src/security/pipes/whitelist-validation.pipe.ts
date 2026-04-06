import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class WhitelistValidationPipe implements PipeTransform {
  transform(value: unknown, metadata: ArgumentMetadata): unknown {
    if (!metadata.metatype || typeof value !== "object" || value === null) return value;
    if (Array.isArray(value)) return value;
    for (const key of Object.keys(value as Record<string, unknown>)) {
      if (key.startsWith("_")) {
        throw new BadRequestException(`Property '${key}' is not allowed`);
      }
    }
    return value;
  }
}
