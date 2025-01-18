"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const SexCheckbox = ({ isLoading }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { control, formState: { errors }, } = (0, react_hook_form_1.useFormContext)();
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "sex", rules: {
            required: t('common.validation.required'),
        }, render: ({ field: { value, onChange } }) => {
            var _a;
            return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormRadio, { label: t('common.sex.label'), options: [
                    { value: utils_1.Sex.Female, label: t('common.sex.female') },
                    { value: utils_1.Sex.Male, label: t('common.sex.male') },
                ], currentValue: value, onChange: onChange, disabled: isLoading, error: String(((_a = errors === null || errors === void 0 ? void 0 : errors.sex) === null || _a === void 0 ? void 0 : _a.message) || '') }));
        } }));
};
exports.default = SexCheckbox;
//# sourceMappingURL=sex-checkbox.js.map