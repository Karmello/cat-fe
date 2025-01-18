"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const classnames_1 = __importDefault(require("classnames"));
const __1 = require("..");
const app_section_layout_module_scss_1 = __importDefault(require("./app-section-layout.module.scss"));
const AppSectionLayout = (props) => {
    const { children, border = false, inverted = false, autoWrap = false, padded = false, } = props;
    return ((0, jsx_runtime_1.jsx)("div", { className: (0, classnames_1.default)(app_section_layout_module_scss_1.default.appSectionLayout, autoWrap && app_section_layout_module_scss_1.default.autoWrap, padded && app_section_layout_module_scss_1.default.padded), children: children.map((child, i) => ((0, jsx_runtime_1.jsxs)("div", { className: (0, classnames_1.default)(app_section_layout_module_scss_1.default.childContainer, border && app_section_layout_module_scss_1.default.border, inverted && app_section_layout_module_scss_1.default.inverted), children: [(0, jsx_runtime_1.jsx)(__1.AppDivider, { size: "small" }), child, (0, jsx_runtime_1.jsx)(__1.AppDivider, { size: "small" })] }, i))) }));
};
exports.default = AppSectionLayout;
//# sourceMappingURL=app-section-layout.js.map