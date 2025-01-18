"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const CurrentPasswordInput = ({ isLoading }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { control, formState: { errors }, } = (0, react_hook_form_1.useFormContext)();
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "currentPassword", rules: {
            required: t('common.validation.required'),
        }, render: ({ field: { value, onChange } }) => {
            var _a;
            return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormInput, { value: value, onChange: onChange, label: t('common.password.currentPassword'), type: "password", maxLength: utils_1.PASSWORD_MAX_LENGTH, autoComplete: "new-password", spellCheck: false, disabled: isLoading, error: String(((_a = errors === null || errors === void 0 ? void 0 : errors.currentPassword) === null || _a === void 0 ? void 0 : _a.message) || '') }));
        } }));
};
exports.default = CurrentPasswordInput;
//# sourceMappingURL=current-password-input.js.map