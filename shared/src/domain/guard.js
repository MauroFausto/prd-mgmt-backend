"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Guard = void 0;
class Guard {
    static againstNullOrUndefined(value, name) {
        if (value === null || value === undefined) {
            throw new Error(`${name} cannot be null or undefined`);
        }
    }
    static againstEmptyString(value, name) {
        if (!value?.trim()) {
            throw new Error(`${name} cannot be empty`);
        }
    }
}
exports.Guard = Guard;
