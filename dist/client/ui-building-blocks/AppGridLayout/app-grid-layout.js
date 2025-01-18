"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const classnames_1 = __importDefault(require("classnames"));
const app_grid_layout_module_scss_1 = __importDefault(require("./app-grid-layout.module.scss"));
const AppGridLayout = (props) => {
    const { children, variant = 'relaxed', justifyContent = 'center', alignItems } = props;
    return ((0, jsx_runtime_1.jsx)("div", { className: (0, classnames_1.default)(app_grid_layout_module_scss_1.default.appGridLayout, app_grid_layout_module_scss_1.default[variant]), style: { justifyContent, alignItems }, children: children }));
};
exports.default = AppGridLayout;
//# sourceMappingURL=app-grid-layout.js.map