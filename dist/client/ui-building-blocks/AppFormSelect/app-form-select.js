"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const classnames_1 = __importDefault(require("classnames"));
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const classes_module_scss_1 = __importDefault(require("../classes.module.scss"));
const AppFormSelect = (props) => {
    const { label = '', value, options, onChange, error = '', position = 'left', disabled = false, } = props;
    return ((0, jsx_runtime_1.jsx)("div", { "data-testid": "app-form-select", className: (0, classnames_1.default)('appFormSelect', classes_module_scss_1.default[position]), children: (0, jsx_runtime_1.jsx)(semantic_imports_1.Form.Dropdown, { label: label && (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormFieldLabel, { label: label, error: error }), value: value, options: options, onChange: (e, data) => {
                e.target.value = String(data.value);
                onChange(e);
            }, selection: true, disabled: disabled }) }));
};
exports.default = AppFormSelect;
//# sourceMappingURL=app-form-select.js.map