import { IUnitOfWork } from "./unit-of-work.interface";

type TransactionClient = {
  $transaction: <T>(fn: () => Promise<T>) => Promise<T>;
};

export class PrismaUnitOfWork implements IUnitOfWork {
  constructor(private readonly prisma: TransactionClient) {}

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    return this.prisma.$transaction(fn);
  }
}
