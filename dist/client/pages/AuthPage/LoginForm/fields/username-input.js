"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const react_hook_form_1 = require("react-hook-form");
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const UsernameInput = ({ isLoading }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { control, formState: { errors }, } = (0, react_hook_form_1.useFormContext)();
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "username", rules: {
            required: t('common.validation.required'),
        }, render: ({ field: { value, onChange } }) => {
            var _a;
            return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormInput, { value: value, onChange: onChange, label: t('common.username.label'), maxLength: utils_1.USERNAME_MAX_LENGTH, disabled: isLoading, error: String(((_a = errors === null || errors === void 0 ? void 0 : errors.username) === null || _a === void 0 ? void 0 : _a.message) || '') }));
        } }));
};
exports.default = UsernameInput;
//# sourceMappingURL=username-input.js.map