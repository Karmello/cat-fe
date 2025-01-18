"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const utils_1 = require("cat-shared/utils");
const validation_1 = require("cat-shared/validation");
const hooks_1 = require("client/hooks");
const NewPasswordInput = ({ isLoading, getRecoveryLinkSuccess }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { recoverPassToken } = (0, hooks_1.useAppContext)();
    const { control, formState: { errors }, } = (0, react_hook_form_1.useFormContext)();
    const isDisabled = isLoading || !recoverPassToken || !getRecoveryLinkSuccess;
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "newPassword", disabled: isDisabled, rules: !isDisabled
            ? {
                required: t('common.validation.required'),
                minLength: {
                    value: utils_1.PASSWORD_MIN_LENGTH,
                    message: t('common.validation.minLength', { min: utils_1.PASSWORD_MIN_LENGTH }),
                },
                maxLength: {
                    value: utils_1.PASSWORD_MAX_LENGTH,
                    message: t('common.validation.maxLength', { max: utils_1.PASSWORD_MAX_LENGTH }),
                },
                validate: value => (0, validation_1.hasCredentialAllCharsValid)(value, true) ||
                    t('common.validation.invalidChars'),
            }
            : {}, render: ({ field: { value, onChange } }) => {
            var _a;
            return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormInput, { value: value, onChange: onChange, label: t('common.password.newPassword'), type: "password", placeholder: `${utils_1.PASSWORD_MIN_LENGTH} - ${utils_1.PASSWORD_MAX_LENGTH}`, maxLength: utils_1.PASSWORD_MAX_LENGTH, disabled: isDisabled, error: String(((_a = errors === null || errors === void 0 ? void 0 : errors.newPassword) === null || _a === void 0 ? void 0 : _a.message) || '') }));
        } }));
};
exports.default = NewPasswordInput;
//# sourceMappingURL=new-password-input.js.map