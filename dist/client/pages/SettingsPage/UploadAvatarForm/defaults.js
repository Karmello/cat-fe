"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("client/utils");
exports.default = {
    image: '',
    crop: { x: 10, y: 10 },
    cropSize: { width: utils_1.AVATAR_SIZE, height: utils_1.AVATAR_SIZE, x: 0, y: 0 },
    zoom: 1,
    minZoom: 1,
    maxZoom: 6,
    rotation: 0,
    zoomWithScroll: false,
    aspect: 1,
    showGrid: false,
    objectFit: 'cover',
};
//# sourceMappingURL=defaults.js.map