"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const api_1 = require("client/api");
const CategoryAutocomplete = ({ isLoading }) => {
    const { t, i18n } = (0, react_i18next_1.useTranslation)();
    const { control, formState: { errors }, setError, } = (0, react_hook_form_1.useFormContext)();
    const { isFetching: isFetchingCategories, data: categories } = (0, api_1.useGetQuestionCategories)({
        onError: err => {
            if (err === null || err === void 0 ? void 0 : err.msg) {
                setError('category', {
                    message: err.msg.text,
                });
            }
        },
    });
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "category", rules: {
            required: t('common.validation.required'),
        }, render: ({ field: { value, onChange } }) => {
            var _a;
            return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormAutoComplete, { value: value, options: categories ? categories[i18n.language.toLowerCase()] : [], label: t('createQuestionPage.fields.category.label'), placeholder: t('createQuestionPage.fields.category.placeholder'), disabled: isLoading || isFetchingCategories, onChange: onChange, required: true, error: String(((_a = errors.category) === null || _a === void 0 ? void 0 : _a.message) || '') }));
        } }));
};
exports.default = CategoryAutocomplete;
//# sourceMappingURL=category-autocomplete.js.map