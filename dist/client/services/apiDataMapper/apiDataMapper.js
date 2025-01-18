"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createQuestionFormValuesToBody = exports.parseApiErrors = exports.getAccountStatus = void 0;
const keys_1 = __importDefault(require("lodash/keys"));
const values_1 = __importDefault(require("lodash/values"));
const utils_1 = require("cat-shared/utils");
const getAccountStatus = (user) => {
    let accountStatus = utils_1.AccountStatus.UNKNOWN;
    if (user) {
        accountStatus = utils_1.AccountStatus.CREATED;
        if (user.config.confirmed) {
            accountStatus = utils_1.AccountStatus.CONFIRMED;
            if (user.config.payment) {
                accountStatus = utils_1.AccountStatus.PAID;
                if (user.config.payment.type === utils_1.AccountStatus.FREE) {
                    accountStatus = utils_1.AccountStatus.FREE;
                }
            }
        }
    }
    return accountStatus;
};
exports.getAccountStatus = getAccountStatus;
const parseApiErrors = (errors) => {
    const parsed = {};
    (0, keys_1.default)(errors).forEach(key => { var _a; return (parsed[String(key)] = ((_a = errors[key].properties) === null || _a === void 0 ? void 0 : _a.message) || errors[key].message); });
    return parsed;
};
exports.parseApiErrors = parseApiErrors;
const createQuestionFormValuesToBody = (formValues) => {
    const { type, category, text, options, correctOptions } = formValues;
    return {
        type,
        category,
        text,
        options: (0, values_1.default)(options).filter(o => o),
        correctOptions,
    };
};
exports.createQuestionFormValuesToBody = createQuestionFormValuesToBody;
//# sourceMappingURL=apiDataMapper.js.map