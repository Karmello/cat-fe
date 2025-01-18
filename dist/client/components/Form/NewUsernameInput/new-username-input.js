"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const validation_1 = require("cat-shared/validation");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const NewUsernameInput = ({ isLoading, apiErrors }) => {
    var _a;
    const { t } = (0, react_i18next_1.useTranslation)();
    const { control, formState: { errors }, } = (0, react_hook_form_1.useFormContext)();
    const error = ((_a = errors === null || errors === void 0 ? void 0 : errors.username) === null || _a === void 0 ? void 0 : _a.message) ||
        ((apiErrors === null || apiErrors === void 0 ? void 0 : apiErrors.username) ? t(`apiValidationErrors.${apiErrors.username}`) : '');
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "username", rules: {
            required: t('common.validation.required'),
            minLength: {
                value: utils_1.USERNAME_MIN_LENGTH,
                message: t('common.validation.minLength', { min: utils_1.USERNAME_MIN_LENGTH }),
            },
            maxLength: {
                value: utils_1.USERNAME_MAX_LENGTH,
                message: t('common.validation.maxLength', { max: utils_1.USERNAME_MAX_LENGTH }),
            },
            validate: value => (0, validation_1.hasCredentialAllCharsValid)(value) || t('common.validation.invalidChars'),
        }, render: ({ field: { value, onChange } }) => {
            return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormInput, { value: value, onChange: onChange, label: t('common.username.label'), placeholder: `${utils_1.USERNAME_MIN_LENGTH} - ${utils_1.USERNAME_MAX_LENGTH}`, maxLength: utils_1.USERNAME_MAX_LENGTH, disabled: isLoading, error: String(error || '') }));
        } }));
};
exports.default = NewUsernameInput;
//# sourceMappingURL=new-username-input.js.map