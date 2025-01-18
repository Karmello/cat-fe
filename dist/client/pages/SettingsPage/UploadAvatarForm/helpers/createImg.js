"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (url) => new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener('load', () => resolve(image));
    image.addEventListener('error', error => reject(error));
    image.src = url;
});
//# sourceMappingURL=createImg.js.map