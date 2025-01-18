"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const semantic_imports_1 = require("client/semantic-imports");
const services_1 = require("client/services");
const utils_1 = require("client/utils");
const app_place_holder_module_scss_1 = __importDefault(require("./app-place-holder.module.scss"));
const AppPlaceHolder = (props) => {
    const { children, loading = false, width = '100%', theme } = props;
    if (!loading) {
        return children;
    }
    const currentTheme = theme || (0, services_1.getLocalLastUserConfig)().theme || utils_1.DEFAULT_THEME;
    return ((0, jsx_runtime_1.jsx)(semantic_imports_1.Placeholder, { "data-testid": "app-placeholder", className: app_place_holder_module_scss_1.default.appPlaceHolder, style: { width }, fluid: true, inverted: currentTheme === 'dark', children: children }));
};
exports.default = AppPlaceHolder;
//# sourceMappingURL=app-place-holder.js.map