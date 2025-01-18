"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const format_1 = __importDefault(require("date-fns/format"));
const utils_1 = require("cat-shared/utils");
exports.default = (req, res) => res.status(200).send({
    status: 'OK',
    buildTime: process.env.BUILD_TIMESTAMP
        ? (0, format_1.default)(Number(process.env.BUILD_TIMESTAMP), utils_1.DATE_TIME_FORMAT)
        : undefined,
});
//# sourceMappingURL=InfoController.js.map