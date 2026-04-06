import { UniqueEntityId } from "./identifier";

export abstract class Entity<TProps> {
  protected readonly _id: UniqueEntityId;
  protected props: TProps;
  private _rowVersion = 0;

  protected constructor(props: TProps, id?: UniqueEntityId) {
    this._id = id ?? UniqueEntityId.create();
    this.props = props;
  }

  get id(): UniqueEntityId {
    return this._id;
  }

  get rowVersion(): number {
    return this._rowVersion;
  }

  protected bumpVersion(): void {
    this._rowVersion += 1;
  }

  equals(entity?: Entity<TProps>): boolean {
    if (!entity) return false;
    return this._id.equals(entity._id);
  }
}
