"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("cat-shared/utils");
const account_1 = require("./account");
describe('services / account', () => {
    describe('isAccountConfirmed', () => {
        it('should not be confirmed', () => {
            expect((0, account_1.isAccountConfirmed)(utils_1.AccountStatus.UNKNOWN)).toBeFalsy();
        });
        it('should not be confirmed', () => {
            expect((0, account_1.isAccountConfirmed)(utils_1.AccountStatus.CREATED)).toBeFalsy();
        });
        it('should be confirmed', () => {
            expect((0, account_1.isAccountConfirmed)(utils_1.AccountStatus.CONFIRMED)).toBeTruthy();
        });
        it('should be confirmed', () => {
            expect((0, account_1.isAccountConfirmed)(utils_1.AccountStatus.FREE)).toBeTruthy();
        });
        it('should be confirmed', () => {
            expect((0, account_1.isAccountConfirmed)(utils_1.AccountStatus.PAID)).toBeTruthy();
        });
    });
    describe('isAccountFull', () => {
        it('should not be full', () => {
            expect((0, account_1.isAccountFull)(utils_1.AccountStatus.UNKNOWN)).toBeFalsy();
        });
        it('should not be full', () => {
            expect((0, account_1.isAccountFull)(utils_1.AccountStatus.CREATED)).toBeFalsy();
        });
        it('should not be full', () => {
            expect((0, account_1.isAccountFull)(utils_1.AccountStatus.CONFIRMED)).toBeFalsy();
        });
        it('should be full', () => {
            expect((0, account_1.isAccountFull)(utils_1.AccountStatus.FREE)).toBeTruthy();
        });
        it('should be full', () => {
            expect((0, account_1.isAccountFull)(utils_1.AccountStatus.PAID)).toBeTruthy();
        });
    });
});
//# sourceMappingURL=account.test.js.map