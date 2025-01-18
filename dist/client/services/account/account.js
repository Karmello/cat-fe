"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAccountFull = exports.isAccountConfirmed = void 0;
const utils_1 = require("cat-shared/utils");
const isAccountConfirmed = (accountStatus) => {
    const allowed = [utils_1.AccountStatus.CONFIRMED, utils_1.AccountStatus.FREE, utils_1.AccountStatus.PAID];
    return allowed.includes(accountStatus);
};
exports.isAccountConfirmed = isAccountConfirmed;
const isAccountFull = (accountStatus) => {
    const allowed = [utils_1.AccountStatus.FREE, utils_1.AccountStatus.PAID];
    return allowed.includes(accountStatus);
};
exports.isAccountFull = isAccountFull;
//# sourceMappingURL=account.js.map