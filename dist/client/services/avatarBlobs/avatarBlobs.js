"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeAllBlobs = exports.removeBlob = exports.getBlob = exports.setBlob = void 0;
let blobUrls = {};
const setBlob = (remoteSrc, blobUrl) => {
    blobUrls[remoteSrc] = blobUrl;
};
exports.setBlob = setBlob;
const getBlob = (remoteSrc) => {
    return blobUrls[remoteSrc];
};
exports.getBlob = getBlob;
const removeBlob = (remoteSrc) => {
    delete blobUrls[remoteSrc];
};
exports.removeBlob = removeBlob;
const removeAllBlobs = () => {
    blobUrls = {};
};
exports.removeAllBlobs = removeAllBlobs;
//# sourceMappingURL=avatarBlobs.js.map