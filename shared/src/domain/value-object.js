"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValueObject = void 0;
class ValueObject {
    props;
    constructor(props) {
        this.props = props;
    }
    equals(valueObject) {
        if (!valueObject)
            return false;
        return JSON.stringify(this.props) === JSON.stringify(valueObject.props);
    }
}
exports.ValueObject = ValueObject;
