"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const app_form_radio_module_scss_1 = __importDefault(require("./app-form-radio.module.scss"));
const AppFormRadio = (props) => {
    const { label, options = [], currentValue, onChange, disabled = false, error = '', } = props;
    const handleChange = (e, data) => {
        if (e) {
            e.target.value = String(data.value);
            onChange(e);
        }
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "appFormRadio", children: [(0, jsx_runtime_1.jsx)(semantic_imports_1.Form.Field, { label: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormFieldLabel, { label: label, error: error }), style: { margin: 0 }, disabled: disabled }), (0, jsx_runtime_1.jsx)(semantic_imports_1.Form.Group, { inline: true, children: options.map(({ value, label }) => ((0, jsx_runtime_1.jsx)(semantic_imports_1.Form.Checkbox, { label: (0, jsx_runtime_1.jsxs)("div", { className: app_form_radio_module_scss_1.default.optionContainer, children: [(0, jsx_runtime_1.jsx)(semantic_imports_1.Form.Radio, { className: app_form_radio_module_scss_1.default.radio, value: value, checked: value === currentValue }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: label })] }), value: value, checked: value === currentValue, onChange: handleChange, disabled: disabled }, value))) })] }));
};
exports.default = AppFormRadio;
//# sourceMappingURL=app-form-radio.js.map