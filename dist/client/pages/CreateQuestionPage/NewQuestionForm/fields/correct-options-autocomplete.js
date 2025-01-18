"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const CorrectOptionsAutocomplete = ({ isLoading }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { control, formState: { errors }, getValues, } = (0, react_hook_form_1.useFormContext)();
    const { numOfOptions } = getValues();
    const OPTIONS = (0, react_1.useMemo)(() => {
        return Array.from({ length: numOfOptions }, (v, k) => ({
            value: String(k),
            text: t('createQuestionPage.fields.answerNumber', { n: k + 1 }),
        }));
    }, [numOfOptions, t]);
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "correctOptions", rules: {
            required: t('common.validation.required'),
        }, render: ({ field: { value, onChange } }) => {
            var _a;
            return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormAutoComplete, { value: value, options: OPTIONS || [], label: t('createQuestionPage.fields.correctOptions.label'), placeholder: t('createQuestionPage.fields.correctOptions.placeholder'), disabled: isLoading, onChange: onChange, required: true, multiple: true, error: String(((_a = errors.correctOptions) === null || _a === void 0 ? void 0 : _a.message) || '') }));
        } }));
};
exports.default = CorrectOptionsAutocomplete;
//# sourceMappingURL=correct-options-autocomplete.js.map