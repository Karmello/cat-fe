"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_easy_crop_1 = __importDefault(require("react-easy-crop"));
const components_1 = require("client/components");
const utils_1 = require("client/utils");
const CropperSection = ({ cropper, setCropper, setCroppedAreaPixels, userId }) => {
    const onCropChange = ({ x, y }) => setCropper(Object.assign(Object.assign({}, cropper), { crop: { x, y } }));
    const onCropComplete = (croppedArea, croppedAreaPixels) => {
        setCroppedAreaPixels(croppedAreaPixels);
    };
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: cropper.image ? ((0, jsx_runtime_1.jsx)(react_easy_crop_1.default, Object.assign({ style: {
                containerStyle: {
                    position: 'relative',
                    margin: '0 auto',
                    width: `${utils_1.AVATAR_SIZE}px`,
                    height: `${utils_1.AVATAR_SIZE}px`,
                    borderRadius: '50%',
                    boxShadow: 'black 0 0 8px 0',
                },
            }, onCropChange: onCropChange, onCropComplete: onCropComplete }, cropper))) : ((0, jsx_runtime_1.jsx)(components_1.UserAvatar, { userId: userId, size: "xlarge", rounded: true })) }));
};
exports.default = CropperSection;
//# sourceMappingURL=cropper-section.js.map