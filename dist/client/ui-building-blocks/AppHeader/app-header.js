"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const classnames_1 = __importDefault(require("classnames"));
const __1 = require("..");
const app_header_module_scss_1 = __importDefault(require("./app-header.module.scss"));
const AppHeader = (props) => {
    const { text = '', size = 'medium', marginBottom = false, color, decoration, dividing = false, centered = false, loading = false, disabled = false, highlightOnHover = false, rightSlot = null, theme, dataTestId, onClick, iconProps, dividerProps, } = props;
    const Icon = () => {
        return ((0, jsx_runtime_1.jsx)("div", { className: (0, classnames_1.default)(app_header_module_scss_1.default.iconContainer, app_header_module_scss_1.default[iconProps.position]), children: (0, jsx_runtime_1.jsx)(__1.AppIcon, Object.assign({}, iconProps, { size: iconProps.size || size })) }));
    };
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: (0, classnames_1.default)(app_header_module_scss_1.default.appHeader, centered && app_header_module_scss_1.default.centered, onClick && app_header_module_scss_1.default.pointer), onClick: onClick, children: (0, jsx_runtime_1.jsxs)("div", { className: app_header_module_scss_1.default.headerContent, children: [iconProps && [undefined, 'left'].includes(iconProps.position) ? ((0, jsx_runtime_1.jsx)(Icon, {})) : null, (0, jsx_runtime_1.jsx)("div", { className: app_header_module_scss_1.default.paragraphContainer, children: (0, jsx_runtime_1.jsx)(__1.AppParagraph, { isHeader: true, text: text, size: size, color: color, decoration: decoration, loading: loading, disabled: disabled, highlightOnHover: highlightOnHover, theme: theme, dataTestId: dataTestId }) }), (iconProps === null || iconProps === void 0 ? void 0 : iconProps.position) === 'right' ? (0, jsx_runtime_1.jsx)(Icon, {}) : null, !loading && rightSlot && (0, jsx_runtime_1.jsx)("div", { className: app_header_module_scss_1.default.rightSlot, children: rightSlot })] }) }), dividing && (0, jsx_runtime_1.jsx)(__1.AppDivider, Object.assign({ border: true, size: "xxsmall" }, dividerProps)), marginBottom && ((0, jsx_runtime_1.jsx)(__1.AppDivider, { size: marginBottom === true ? 'medium' : marginBottom }))] }));
};
exports.default = AppHeader;
//# sourceMappingURL=app-header.js.map