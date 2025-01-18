"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const classnames_1 = __importDefault(require("classnames"));
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const app_chip_module_scss_1 = __importDefault(require("./app-chip.module.scss"));
const classes_module_scss_1 = __importDefault(require("../classes.module.scss"));
const AppChip = (props) => {
    const { text = '', variant = 'success', iconName, centered = false, onIconClick = null, } = props;
    return ((0, jsx_runtime_1.jsx)(semantic_imports_1.Label, { "data-testid": "app-chip", className: (0, classnames_1.default)(app_chip_module_scss_1.default.appChip, app_chip_module_scss_1.default[variant], centered && classes_module_scss_1.default.center), content: (0, jsx_runtime_1.jsxs)("div", { className: app_chip_module_scss_1.default.content, children: [text ? (0, jsx_runtime_1.jsx)("div", { children: text }) : null, iconName && ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppIcon, { name: iconName, size: "small", onClick: onIconClick, pointer: Boolean(onIconClick) }))] }) }));
};
exports.default = AppChip;
//# sourceMappingURL=app-chip.js.map