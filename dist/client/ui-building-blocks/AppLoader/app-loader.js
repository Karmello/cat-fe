"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const semantic_imports_1 = require("client/semantic-imports");
const app_loader_module_scss_1 = __importDefault(require("./app-loader.module.scss"));
const classes_module_scss_1 = __importDefault(require("../classes.module.scss"));
const AppLoader = (props) => {
    const { children = null, active = true, absolute = false } = props;
    return ((0, jsx_runtime_1.jsx)("span", { className: absolute ? classes_module_scss_1.default.absolute : undefined, children: active ? ((0, jsx_runtime_1.jsx)(semantic_imports_1.Loader, { "data-testid": "app-loader", className: app_loader_module_scss_1.default.appLoader, size: "small", active: true })) : (children) }));
};
exports.default = AppLoader;
//# sourceMappingURL=app-loader.js.map