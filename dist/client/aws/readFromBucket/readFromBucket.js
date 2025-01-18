"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const aws_1 = __importDefault(require("client/aws"));
exports.default = (url) => {
    return (0, aws_1.default)(url, {
        method: 'GET',
        responseType: 'arraybuffer',
        headers: {
            'Cache-Control': 'no-cache',
            Pragma: 'no-cache',
            Expires: '0',
        },
    });
};
//# sourceMappingURL=readFromBucket.js.map