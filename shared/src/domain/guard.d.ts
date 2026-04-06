export declare class Guard {
    static againstNullOrUndefined<T>(value: T | null | undefined, name: string): void;
    static againstEmptyString(value: string, name: string): void;
}
