"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const classnames_1 = __importDefault(require("classnames"));
const __1 = require("..");
const app_divider_module_scss_1 = __importDefault(require("./app-divider.module.scss"));
const AppDivider = (props) => {
    const { size = 'medium', border = false } = props;
    const Base = () => ((0, jsx_runtime_1.jsx)("div", { "data-testid": "app-divider", className: (0, classnames_1.default)(app_divider_module_scss_1.default.appDivider, app_divider_module_scss_1.default[size], border && app_divider_module_scss_1.default.border) }));
    if (__1.DEBUG_MODE) {
        return ((0, jsx_runtime_1.jsxs)("div", { className: app_divider_module_scss_1.default.appDividerContainer, "data-testid": "app-divider-container", children: [(0, jsx_runtime_1.jsx)("div", { className: app_divider_module_scss_1.default.size, children: size }), (0, jsx_runtime_1.jsx)(Base, {})] }));
    }
    return (0, jsx_runtime_1.jsx)(Base, {});
};
exports.default = AppDivider;
//# sourceMappingURL=app-divider.js.map