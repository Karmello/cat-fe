"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (value, isPassword) => {
    const pattern = isPassword ? /^([a-zA-Z0-9-_!?@#$%&]+)$/ : /^([a-zA-Z0-9_]+)$/;
    return new RegExp(pattern).test(value);
};
//# sourceMappingURL=index.js.map