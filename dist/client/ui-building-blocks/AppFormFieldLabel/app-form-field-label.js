"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const app_paragraph_1 = __importDefault(require("../AppParagraph/app-paragraph"));
const AppFormFieldLabel = ({ label, error = '' }) => {
    return ((0, jsx_runtime_1.jsx)(app_paragraph_1.default, { text: !error ? label : `${label} ${error}`, color: error ? 'error' : 'primary', size: "small", marginBottom: "xxsmall" }));
};
exports.default = AppFormFieldLabel;
//# sourceMappingURL=app-form-field-label.js.map