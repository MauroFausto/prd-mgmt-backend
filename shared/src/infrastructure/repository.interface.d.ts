import { Entity } from "../domain/entity";
import { UniqueEntityId } from "../domain/identifier";
export interface IRepository<T extends Entity<unknown>> {
    findById(id: UniqueEntityId): Promise<T | null>;
    save(entity: T): Promise<void>;
    delete(entity: T): Promise<void>;
}
