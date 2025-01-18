"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readFromBucket = void 0;
const axios_1 = __importDefault(require("axios"));
exports.default = axios_1.default.create({
    timeout: 25000,
});
var readFromBucket_1 = require("./readFromBucket/readFromBucket");
Object.defineProperty(exports, "readFromBucket", { enumerable: true, get: function () { return __importDefault(readFromBucket_1).default; } });
//# sourceMappingURL=index.js.map