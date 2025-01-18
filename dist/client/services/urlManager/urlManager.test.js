"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const urlManager_1 = require("./urlManager");
describe('services / urlManager', () => {
    describe('getCountryFlagUrl', () => {
        it('should return null when no user', () => {
            expect((0, urlManager_1.getCountryFlagUrl)(null)).toBeNull();
        });
        it('should return url when user passed', () => {
            expect((0, urlManager_1.getCountryFlagUrl)({ country: 'PL' })).toBe('https://flagsapi.com/PL/shiny/48.png');
        });
    });
    describe('getUserAvatarUrl', () => {
        it('should return an empty string when no user id passed', () => {
            expect((0, urlManager_1.getUserAvatarUrl)('bucket-url', null)).toBe('');
        });
        it('should return url when user id passed', () => {
            expect((0, urlManager_1.getUserAvatarUrl)('bucket-url', '1234')).toBe('bucket-url/users/1234/avatar.png');
        });
    });
    describe('getAssetUrl', () => {
        it('should return url', () => {
            expect((0, urlManager_1.getAssetUrl)('filename.ext')).toBe('https://cat-fe-assets.s3.eu-central-1.amazonaws.com/filename.ext');
        });
    });
    describe('getQuestionUrl', () => {
        it('should return url', () => {
            expect((0, urlManager_1.getQuestionUrl)('1234')).toBe('/question?_id=1234');
        });
    });
});
//# sourceMappingURL=urlManager.test.js.map