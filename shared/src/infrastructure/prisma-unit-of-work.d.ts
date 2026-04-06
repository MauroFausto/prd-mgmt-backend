import { IUnitOfWork } from "./unit-of-work.interface";
type TransactionClient = {
    $transaction: <T>(fn: () => Promise<T>) => Promise<T>;
};
export declare class PrismaUnitOfWork implements IUnitOfWork {
    private readonly prisma;
    constructor(prisma: TransactionClient);
    execute<T>(fn: () => Promise<T>): Promise<T>;
}
export {};
