"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("cat-shared/utils");
const apiDataMapper_1 = require("./apiDataMapper");
describe('services / apiDataMapper', () => {
    describe('getAccountStatus', () => {
        it('should return "unknown" status when no user provided', () => {
            expect((0, apiDataMapper_1.getAccountStatus)(undefined)).toBe(utils_1.AccountStatus.UNKNOWN);
        });
        it('should return "created" status when user not confirmed', () => {
            expect((0, apiDataMapper_1.getAccountStatus)({ config: { confirmed: false } })).toBe(utils_1.AccountStatus.CREATED);
        });
        it('should return "confirmed" status when user confirmed but no payment done', () => {
            expect((0, apiDataMapper_1.getAccountStatus)({ config: { confirmed: true } })).toBe(utils_1.AccountStatus.CONFIRMED);
        });
        it('should return "paid" status when payment done', () => {
            expect((0, apiDataMapper_1.getAccountStatus)({ config: { confirmed: true, payment: {} } })).toBe(utils_1.AccountStatus.PAID);
        });
        it('should return "free" status when payment type is set to free', () => {
            expect((0, apiDataMapper_1.getAccountStatus)({
                config: { confirmed: true, payment: { type: 'FREE' } },
            })).toBe(utils_1.AccountStatus.FREE);
        });
    });
    describe('parseApiErrors', () => {
        it('should parse api errors properly', () => {
            expect((0, apiDataMapper_1.parseApiErrors)({
                email: { message: 'invalid' },
            })).toStrictEqual({
                email: 'invalid',
            });
        });
    });
});
//# sourceMappingURL=apiDataMapper.test.js.map