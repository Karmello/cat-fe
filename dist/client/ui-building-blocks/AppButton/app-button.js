"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const classnames_1 = __importDefault(require("classnames"));
const semantic_imports_1 = require("client/semantic-imports");
const __1 = require("..");
const app_button_module_scss_1 = __importDefault(require("./app-button.module.scss"));
const classes_module_scss_1 = __importDefault(require("../classes.module.scss"));
const AppButton = (props) => {
    const { variant = 'success', text, size = 'small', iconName, href, position = 'left', textPosition = 'center', iconPosition = 'left', fullWidth = false, dataTestId = 'app-button', ariaLabel, tabIndex } = props, rest = __rest(props, ["variant", "text", "size", "iconName", "href", "position", "textPosition", "iconPosition", "fullWidth", "dataTestId", "ariaLabel", "tabIndex"]);
    const Icon = () => {
        return ((0, jsx_runtime_1.jsx)("span", { "data-testid": "app-button-icon", style: {
                visibility: rest.loading ? 'hidden' : 'visible',
            }, children: (0, jsx_runtime_1.jsx)(__1.AppIcon, { name: iconName, size: size }) }));
    };
    const Btn = () => ((0, jsx_runtime_1.jsx)("div", { className: classes_module_scss_1.default[position], children: (0, jsx_runtime_1.jsx)(semantic_imports_1.Button, Object.assign({ className: (0, classnames_1.default)(app_button_module_scss_1.default.appButton, app_button_module_scss_1.default[variant], app_button_module_scss_1.default[size], app_button_module_scss_1.default[`textPosition_${textPosition}`], classes_module_scss_1.default[position]), fluid: fullWidth, "data-testid": dataTestId, "aria-label": ariaLabel, tabIndex: tabIndex }, rest, { children: (0, jsx_runtime_1.jsxs)("span", { className: app_button_module_scss_1.default.content, children: [iconName && iconPosition === 'left' && ((0, jsx_runtime_1.jsx)("span", { className: (0, classnames_1.default)(text && app_button_module_scss_1.default.iconLeft), children: (0, jsx_runtime_1.jsx)(Icon, {}) })), text && (0, jsx_runtime_1.jsx)("span", { className: app_button_module_scss_1.default.text, children: text }), iconName && iconPosition === 'right' && ((0, jsx_runtime_1.jsx)("span", { className: (0, classnames_1.default)(text && app_button_module_scss_1.default.iconRight), children: (0, jsx_runtime_1.jsx)(Icon, {}) }))] }) })) }));
    if (href) {
        return ((0, jsx_runtime_1.jsx)("a", { href: href, target: "_blank", rel: "noreferrer", children: (0, jsx_runtime_1.jsx)(Btn, {}) }));
    }
    else {
        return (0, jsx_runtime_1.jsx)(Btn, {});
    }
};
exports.default = AppButton;
//# sourceMappingURL=app-button.js.map