import { Entity } from "../domain/entity";
import { IRepository } from "./repository.interface";
export declare abstract class PrismaRepository<T extends Entity<unknown>> implements IRepository<T> {
    abstract findById(id: {
        toString: () => string;
    }): Promise<T | null>;
    abstract save(entity: T): Promise<void>;
    abstract delete(entity: T): Promise<void>;
}
