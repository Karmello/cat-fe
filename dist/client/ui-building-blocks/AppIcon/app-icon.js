"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const classnames_1 = __importDefault(require("classnames"));
const semantic_imports_1 = require("client/semantic-imports");
const __1 = require("..");
const app_icon_module_scss_1 = __importDefault(require("./app-icon.module.scss"));
const AppIcon = (props) => {
    const { name, variant = 'success', size = 'medium', disabled = false, inverted = false, pointer = false, popupText = '', onClick = null, } = props;
    const IconComponent = () => ((0, jsx_runtime_1.jsx)(semantic_imports_1.Icon, { "data-testid": "app-icon", className: (0, classnames_1.default)(app_icon_module_scss_1.default.appIcon, app_icon_module_scss_1.default[variant], app_icon_module_scss_1.default[size], disabled && app_icon_module_scss_1.default.disabled, pointer && !disabled && app_icon_module_scss_1.default.pointer), name: __1.APP_ICONS[name], onClick: !disabled ? onClick : null, inverted: inverted }));
    if (!popupText) {
        return (0, jsx_runtime_1.jsx)(IconComponent, {});
    }
    else {
        return ((0, jsx_runtime_1.jsx)(__1.AppPopup, { text: popupText, children: (0, jsx_runtime_1.jsx)(IconComponent, {}) }));
    }
};
exports.default = AppIcon;
//# sourceMappingURL=app-icon.js.map