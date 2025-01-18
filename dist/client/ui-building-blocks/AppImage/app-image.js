"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const classnames_1 = __importDefault(require("classnames"));
const app_image_module_scss_1 = __importDefault(require("./app-image.module.scss"));
const classes_module_scss_1 = __importDefault(require("../classes.module.scss"));
const AppImage = (props) => {
    const { src, centered = false, width, height, alt = '', shadow = false, rounded = false, onClick = null, } = props;
    return ((0, jsx_runtime_1.jsx)("img", { style: { width, height }, className: (0, classnames_1.default)(app_image_module_scss_1.default.appImage, centered && classes_module_scss_1.default.center, onClick && app_image_module_scss_1.default.pointer, shadow && app_image_module_scss_1.default.shadow, rounded && app_image_module_scss_1.default.rounded), src: src, width: width, height: height, alt: alt, onClick: onClick }));
};
exports.default = AppImage;
//# sourceMappingURL=app-image.js.map