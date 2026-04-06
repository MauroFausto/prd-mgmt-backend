"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Entity = void 0;
const identifier_1 = require("./identifier");
class Entity {
    _id;
    props;
    _rowVersion = 0;
    constructor(props, id) {
        this._id = id ?? identifier_1.UniqueEntityId.create();
        this.props = props;
    }
    get id() {
        return this._id;
    }
    get rowVersion() {
        return this._rowVersion;
    }
    bumpVersion() {
        this._rowVersion += 1;
    }
    equals(entity) {
        if (!entity)
            return false;
        return this._id.equals(entity._id);
    }
}
exports.Entity = Entity;
