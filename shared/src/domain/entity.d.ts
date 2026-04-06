import { UniqueEntityId } from "./identifier";
export declare abstract class Entity<TProps> {
    protected readonly _id: UniqueEntityId;
    protected props: TProps;
    private _rowVersion;
    protected constructor(props: TProps, id?: UniqueEntityId);
    get id(): UniqueEntityId;
    get rowVersion(): number;
    protected bumpVersion(): void;
    equals(entity?: Entity<TProps>): boolean;
}
