"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UniqueEntityId = void 0;
const crypto_1 = require("crypto");
class UniqueEntityId {
    value;
    constructor(value) {
        this.value = value;
    }
    static create(value) {
        return new UniqueEntityId(value ?? (0, crypto_1.randomUUID)());
    }
    toString() {
        return this.value;
    }
    equals(other) {
        return this.value === other.value;
    }
}
exports.UniqueEntityId = UniqueEntityId;
