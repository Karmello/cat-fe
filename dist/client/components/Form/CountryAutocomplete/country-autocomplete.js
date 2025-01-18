"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const react_hook_form_1 = require("react-hook-form");
const api_1 = require("client/api");
const services_1 = require("client/services");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const CountryAutocomplete = ({ isLoading }) => {
    const { t, i18n } = (0, react_i18next_1.useTranslation)();
    const { control, formState: { errors }, setError, } = (0, react_hook_form_1.useFormContext)();
    const { data: countries, isLoading: isLoadingCountries } = (0, api_1.useGetCountries)({
        onError: err => {
            if (err === null || err === void 0 ? void 0 : err.msg) {
                setError('country', {
                    message: t(`apiMsgs.${err.msg.code}`),
                });
                (0, services_1.displaySnackBar)(err.msg);
            }
        },
    });
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "country", rules: {
            required: t('common.validation.required'),
        }, render: ({ field: { value, onChange } }) => {
            var _a;
            return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormAutoComplete, { label: t('common.country.label'), placeholder: t('common.country.placeholder'), value: value, options: countries ? countries[i18n.language.toLowerCase()] : [], disabled: isLoadingCountries || isLoading, error: String(((_a = errors.country) === null || _a === void 0 ? void 0 : _a.message) || ''), onChange: onChange }));
        } }));
};
exports.default = CountryAutocomplete;
//# sourceMappingURL=country-autocomplete.js.map