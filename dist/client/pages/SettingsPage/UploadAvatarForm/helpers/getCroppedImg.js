"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("client/utils");
const createImg_1 = __importDefault(require("./createImg"));
exports.default = (imageSrc_1, pixelCrop_1, ...args_1) => __awaiter(void 0, [imageSrc_1, pixelCrop_1, ...args_1], void 0, function* (imageSrc, pixelCrop, rotation = 0) {
    const image = yield (0, createImg_1.default)(imageSrc);
    if (image instanceof ErrorEvent) {
        throw image;
    }
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const maxSize = Math.max(Number(image.width), Number(image.height));
    const safeArea = 2 * ((maxSize / 2) * Math.sqrt(2));
    canvas.width = safeArea;
    canvas.height = safeArea;
    ctx.translate(safeArea / 2, safeArea / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.translate(-safeArea / 2, -safeArea / 2);
    ctx.drawImage(image, safeArea / 2 - Number(image.width) * 0.5, safeArea / 2 - Number(image.height) * 0.5);
    const data = ctx.getImageData(0, 0, safeArea, safeArea);
    canvas.width = pixelCrop.width;
    canvas.height = pixelCrop.height;
    ctx.putImageData(data, 0 - safeArea / 2 + Number(image.width) * 0.5 - pixelCrop.x, 0 - safeArea / 2 + Number(image.height) * 0.5 - pixelCrop.y);
    const image2 = yield (0, createImg_1.default)(canvas.toDataURL('image/png'));
    const canvas2 = document.createElement('canvas');
    const ctx2 = canvas2.getContext('2d');
    canvas2.width = utils_1.AVATAR_SIZE;
    canvas2.height = utils_1.AVATAR_SIZE;
    ctx2.drawImage(image2, 0, 0, utils_1.AVATAR_SIZE, utils_1.AVATAR_SIZE);
    const data2 = ctx2.getImageData(0, 0, utils_1.AVATAR_SIZE, utils_1.AVATAR_SIZE);
    ctx2.putImageData(data2, 0, 0);
    return canvas2.toDataURL('image/png');
});
//# sourceMappingURL=getCroppedImg.js.map