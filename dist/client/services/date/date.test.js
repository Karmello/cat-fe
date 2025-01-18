"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const date_1 = require("./date");
describe('services / date', () => {
    describe('humanizeFromToNow', () => {
        it('should return null when no timestamp', () => {
            expect((0, date_1.humanizeFromToNow)(null, 'PL')).toBeNull();
        });
        it('should return proper string', () => {
            expect((0, date_1.humanizeFromToNow)(Date.now(), 'PL')).toBe('mniej niż minutę temu');
        });
    });
});
//# sourceMappingURL=date.test.js.map