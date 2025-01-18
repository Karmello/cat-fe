"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const utils_1 = require("cat-shared/utils");
const validation_1 = require("cat-shared/validation");
const EmailInput = ({ getRecoveryLinkSuccess, apiErrors, isLoading }) => {
    var _a;
    const { t } = (0, react_i18next_1.useTranslation)();
    const { control, formState: { errors }, } = (0, react_hook_form_1.useFormContext)();
    const error = ((_a = errors === null || errors === void 0 ? void 0 : errors.email) === null || _a === void 0 ? void 0 : _a.message) ||
        ((apiErrors === null || apiErrors === void 0 ? void 0 : apiErrors.email) ? t(`apiValidationErrors.${apiErrors.email}`) : '');
    const isDisabled = isLoading || getRecoveryLinkSuccess;
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "email", rules: {
            required: t('common.validation.required'),
            validate: value => (0, validation_1.isEmailValid)(value) || t('common.validation.invalid'),
        }, render: ({ field: { value, onChange } }) => {
            return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormInput, { value: value, onChange: onChange, label: t('common.email.label'), placeholder: t('common.email.placeholder'), maxLength: utils_1.EMAIL_MAX_LENGTH, disabled: isDisabled, error: String(error || '') }));
        } }));
};
exports.default = EmailInput;
//# sourceMappingURL=email-input.js.map