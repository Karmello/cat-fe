"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const classnames_1 = __importDefault(require("classnames"));
const app_header_1 = __importDefault(require("../AppHeader/app-header"));
const app_divider_1 = __importDefault(require("../AppDivider/app-divider"));
const app_segment_module_scss_1 = __importDefault(require("./app-segment.module.scss"));
const AppSegment = (props) => {
    const { children, maxWidth, centered = false, marginBottom = 'large', headerProps, } = props;
    const onClick = (e) => {
        window.scrollTo({
            top: window.scrollY + e.currentTarget.getBoundingClientRect().top - 10,
            behavior: 'smooth',
        });
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: (0, classnames_1.default)(app_segment_module_scss_1.default.appSegment, maxWidth && app_segment_module_scss_1.default[maxWidth], centered && app_segment_module_scss_1.default.centered), children: [headerProps && ((0, jsx_runtime_1.jsx)(app_header_1.default, Object.assign({ marginBottom: "medium" }, headerProps, { dividing: true, onClick: onClick }))), children, marginBottom && ((0, jsx_runtime_1.jsx)(app_divider_1.default, { size: marginBottom === true ? 'large' : marginBottom }))] }));
};
exports.default = AppSegment;
//# sourceMappingURL=app-segment.js.map