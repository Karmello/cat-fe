"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const semantic_imports_1 = require("client/semantic-imports");
const app_popup_module_scss_1 = __importDefault(require("./app-popup.module.scss"));
const AppPopup = (props) => {
    const { children, text } = props;
    if (!text) {
        return children;
    }
    return ((0, jsx_runtime_1.jsx)(semantic_imports_1.Popup, { className: app_popup_module_scss_1.default.appPopup, content: text, mouseEnterDelay: 0, mouseLeaveDelay: 0, trigger: (0, jsx_runtime_1.jsx)("div", { className: app_popup_module_scss_1.default.trigger, children: children }), inverted: true }));
};
exports.default = AppPopup;
//# sourceMappingURL=app-popup.js.map