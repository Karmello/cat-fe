"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getQuestionUrl = exports.imgResToBlobUrl = exports.getAssetUrl = exports.getUserAvatarUrl = exports.getCountryFlagUrl = void 0;
const utils_1 = require("client/utils");
const getCountryFlagUrl = (user) => {
    if (!user)
        return null;
    return `https://flagsapi.com/${user.country}/shiny/${utils_1.COUNTRY_FLAG_SIZE}.png`;
};
exports.getCountryFlagUrl = getCountryFlagUrl;
const getUserAvatarUrl = (bucketUrl, userId) => {
    if (!userId) {
        return '';
    }
    return `${bucketUrl}/users/${userId}/avatar.png`;
};
exports.getUserAvatarUrl = getUserAvatarUrl;
const getAssetUrl = (filename) => {
    return `https://cat-fe-assets.s3.eu-central-1.amazonaws.com/${filename}`;
};
exports.getAssetUrl = getAssetUrl;
const imgResToBlobUrl = (res) => {
    const blob = new Blob([Buffer.from(res.data, 'binary')], {
        type: 'image/png',
    });
    return URL.createObjectURL(blob);
};
exports.imgResToBlobUrl = imgResToBlobUrl;
const getQuestionUrl = (questionId) => {
    return `/question?_id=${questionId}`;
};
exports.getQuestionUrl = getQuestionUrl;
//# sourceMappingURL=urlManager.js.map