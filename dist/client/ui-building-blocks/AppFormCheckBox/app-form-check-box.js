"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const app_form_check_box_module_scss_1 = __importDefault(require("./app-form-check-box.module.scss"));
require("./app-form-check-box.scss");
const AppFormCheckBox = (props) => {
    const { currentValues = [], options = [], onChange, disabled = false } = props;
    return ((0, jsx_runtime_1.jsx)("div", { className: "appFormCheckBox", children: options.map(({ value, label }) => {
            const handleChange = (e, data) => {
                const newValues = [];
                if (data.checked) {
                    newValues.push(...currentValues, value);
                }
                else {
                    newValues.push(...currentValues.filter(v => v !== value));
                }
                onChange(newValues);
            };
            return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(semantic_imports_1.Form.Checkbox, { className: app_form_check_box_module_scss_1.default.appFormCheckBox, label: (0, jsx_runtime_1.jsxs)("div", { className: app_form_check_box_module_scss_1.default.optionContainer, children: [(0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(semantic_imports_1.Form.Checkbox, { value: value, checked: currentValues.includes(value) }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: label }) })] }), checked: currentValues.includes(value), disabled: disabled, onChange: handleChange }, value), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "xxsmall" })] }));
        }) }));
};
exports.default = AppFormCheckBox;
//# sourceMappingURL=app-form-check-box.js.map