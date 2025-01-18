"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const classnames_1 = __importDefault(require("classnames"));
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const app_form_input_module_scss_1 = __importDefault(require("./app-form-input.module.scss"));
const AppFormInput = (props) => {
    const [displayPassword, toggleDisplayPassword] = (0, react_1.useState)(false);
    const { id, type = 'text', placeholder = '', maxLength, autoComplete = 'off', spellCheck = false, label = '', disabled = false, error = '', value, onChange, onClearText, } = props;
    const isPassword = type === 'password';
    const isClearable = Boolean(onClearText);
    const handlePasswordVisibilityToggle = () => {
        toggleDisplayPassword(!displayPassword);
    };
    const hasIcon = isPassword || isClearable;
    return ((0, jsx_runtime_1.jsxs)("div", { className: (0, classnames_1.default)(app_form_input_module_scss_1.default.appFormInput, hasIcon && app_form_input_module_scss_1.default.hasIcon, error && 'error', 'appFormInput'), children: [(0, jsx_runtime_1.jsx)(semantic_imports_1.Form.Input, { id: id, type: type === 'password' && displayPassword ? 'text' : type, placeholder: placeholder, maxLength: maxLength, autoComplete: autoComplete, spellCheck: spellCheck, disabled: disabled, label: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormFieldLabel, { label: label, error: error }), value: value, onChange: onChange }), (0, jsx_runtime_1.jsxs)("div", { className: app_form_input_module_scss_1.default.iconContainer, children: [isPassword && !isClearable && ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppIcon, { name: displayPassword ? 'EYE' : 'EYE_SLASH', size: "small", onClick: handlePasswordVisibilityToggle, disabled: disabled, pointer: true })), !isPassword && isClearable && value && ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppIcon, { name: "CLOSE", size: "small", onClick: onClearText, disabled: disabled, pointer: true }))] })] }));
};
exports.default = AppFormInput;
//# sourceMappingURL=app-form-input.js.map