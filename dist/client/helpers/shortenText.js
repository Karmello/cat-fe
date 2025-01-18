"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (text, maxLength) => {
    if (text.length > maxLength) {
        return text.substring(0, maxLength) + ' ...';
    }
    return text;
};
//# sourceMappingURL=shortenText.js.map