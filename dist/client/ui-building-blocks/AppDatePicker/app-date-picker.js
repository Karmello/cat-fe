"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_semantic_ui_datepickers_1 = __importDefault(require("react-semantic-ui-datepickers"));
const react_i18next_1 = require("react-i18next");
const utils_1 = require("client/utils");
const services_1 = require("client/services");
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
require("./app-date-picker.scss");
const AppDatePicker = (props) => {
    const { t, i18n } = (0, react_i18next_1.useTranslation)();
    const { label, minDate, value, onChange, disabled, error } = props;
    const currentTheme = (0, services_1.getLocalLastUserConfig)().theme || utils_1.DEFAULT_THEME;
    const handleChange = (e, data) => {
        const date = data.value;
        if (date) {
            date.setHours(-new Date(date).getTimezoneOffset() / 60);
            e.target.value = date.toString();
        }
        else {
            e.target.value = null;
        }
        onChange(e);
    };
    return ((0, jsx_runtime_1.jsx)("div", { className: "appDatePicker", children: (0, jsx_runtime_1.jsx)(semantic_imports_1.Form.Field, { control: () => ((0, jsx_runtime_1.jsx)(react_semantic_ui_datepickers_1.default, { value: value ? new Date(value) : null, onChange: handleChange, size: "big", format: t('common.date.format'), placeholder: t('common.date.placeholder'), minDate: minDate, maxDate: new Date(), autoComplete: "off", locale: utils_1.DATE_PICKER_LOCALES[i18n.language], showToday: false, inverted: currentTheme === 'light', clearIcon: null, icon: null, keepOpenOnClear: true, keepOpenOnSelect: true, disabled: disabled })), label: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormFieldLabel, { label: label, error: error }), disabled: disabled }) }));
};
exports.default = AppDatePicker;
//# sourceMappingURL=app-date-picker.js.map