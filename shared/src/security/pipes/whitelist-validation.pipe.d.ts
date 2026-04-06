import { ArgumentMetadata, PipeTransform } from "@nestjs/common";
export declare class WhitelistValidationPipe implements PipeTransform {
    transform(value: unknown, metadata: ArgumentMetadata): unknown;
}
