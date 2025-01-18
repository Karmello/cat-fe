"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const classnames_1 = __importDefault(require("classnames"));
const ui_building_blocks_1 = require("client/ui-building-blocks");
const app_paragraph_module_scss_1 = __importDefault(require("./app-paragraph.module.scss"));
const classes_module_scss_1 = __importDefault(require("../classes.module.scss"));
const AppParagraph = (props) => {
    const { isHeader = false, text, size = 'medium', marginBottom = false, color = 'primary', decoration, centered = false, loading = false, disabled = false, highlightOnHover = false, theme, dataTestId, onClick, } = props;
    const elementClasses = (0, classnames_1.default)(app_paragraph_module_scss_1.default.appParagraph, app_paragraph_module_scss_1.default[size], app_paragraph_module_scss_1.default[color], centered && classes_module_scss_1.default.textCenter, !disabled && highlightOnHover && app_paragraph_module_scss_1.default.highlightOnHover, decoration && app_paragraph_module_scss_1.default[decoration], !disabled && onClick && app_paragraph_module_scss_1.default.pointer, loading && app_paragraph_module_scss_1.default.loading, disabled && app_paragraph_module_scss_1.default.disabled);
    const elementProps = {
        className: elementClasses,
        onClick,
        'data-testid': dataTestId,
    };
    const elementContent = !loading ? text : '...';
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppPlaceHolder, { loading: loading, theme: theme, children: !isHeader ? ((0, jsx_runtime_1.jsx)("p", Object.assign({ className: elementClasses }, elementProps, { children: elementContent }))) : ((0, jsx_runtime_1.jsx)("h1", Object.assign({ className: elementClasses }, elementProps, { children: elementContent }))) }), marginBottom && ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: marginBottom === true ? 'small' : marginBottom }))] }));
};
exports.default = AppParagraph;
//# sourceMappingURL=app-paragraph.js.map