"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.shortenText = exports.formatNumber = exports.fixScrollPosition = exports.copyToClipboard = void 0;
var copyToClipboard_1 = require("./copyToClipboard");
Object.defineProperty(exports, "copyToClipboard", { enumerable: true, get: function () { return __importDefault(copyToClipboard_1).default; } });
var fixScrollPosition_1 = require("./fixScrollPosition");
Object.defineProperty(exports, "fixScrollPosition", { enumerable: true, get: function () { return __importDefault(fixScrollPosition_1).default; } });
var formatNumber_1 = require("./formatNumber");
Object.defineProperty(exports, "formatNumber", { enumerable: true, get: function () { return __importDefault(formatNumber_1).default; } });
var shortenText_1 = require("./shortenText");
Object.defineProperty(exports, "shortenText", { enumerable: true, get: function () { return __importDefault(shortenText_1).default; } });
__exportStar(require("./testing"), exports);
//# sourceMappingURL=index.js.map