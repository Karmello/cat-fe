"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const avatarBlobs_1 = require("./avatarBlobs");
describe('services / avatarBlobs', () => {
    it('should not find blob', () => {
        expect((0, avatarBlobs_1.getBlob)('src')).toBeUndefined();
    });
    it('should find blob', () => {
        (0, avatarBlobs_1.setBlob)('src', 'blob');
        expect((0, avatarBlobs_1.getBlob)('src')).toBe('blob');
    });
    it('should remove blob', () => {
        (0, avatarBlobs_1.setBlob)('src', 'blob');
        expect((0, avatarBlobs_1.getBlob)('src')).toBe('blob');
        (0, avatarBlobs_1.removeBlob)('src');
        expect((0, avatarBlobs_1.getBlob)('src')).toBeUndefined();
    });
    it('should remove all blobs', () => {
        (0, avatarBlobs_1.setBlob)('src1', 'blob1');
        (0, avatarBlobs_1.setBlob)('src2', 'blob2');
        expect((0, avatarBlobs_1.getBlob)('src1')).toBe('blob1');
        expect((0, avatarBlobs_1.getBlob)('src2')).toBe('blob2');
        (0, avatarBlobs_1.removeAllBlobs)();
        expect((0, avatarBlobs_1.getBlob)('src1')).toBeUndefined();
        expect((0, avatarBlobs_1.getBlob)('src1')).toBeUndefined();
    });
});
//# sourceMappingURL=avatarBlobs.test.js.map