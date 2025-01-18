"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const classnames_1 = __importDefault(require("classnames"));
const isArray_1 = __importDefault(require("lodash/isArray"));
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const AppFormAutoComplete = (props) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { label, placeholder, value, options = [], disabled = false, multiple = false, required = false, error = '', onChange, } = props;
    const excludeAllOption = !multiple || required;
    return ((0, jsx_runtime_1.jsx)("div", { className: (0, classnames_1.default)('appFormAutoComplete', error && 'error'), children: (0, jsx_runtime_1.jsx)(semantic_imports_1.Form.Dropdown, { label: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormFieldLabel, { label: label, error: error }), placeholder: placeholder, value: excludeAllOption
                ? value
                : typeof value === 'object' && value.length
                    ? value.filter(v => v !== 'all')
                    : ['all'], options: excludeAllOption || value.length
                ? options
                : [{ value: 'all', text: 'All' }, ...options], onChange: (e, data) => {
                if ((0, isArray_1.default)(data.value) && data.value.length > 1) {
                    onChange({ target: { value: data.value.filter(v => v !== 'all') } });
                }
                else {
                    onChange({ target: { value: data.value } });
                }
            }, search: true, selection: true, multiple: multiple, disabled: disabled, noResultsMessage: t('common.info.nothingToDisplay') }) }));
};
exports.default = AppFormAutoComplete;
//# sourceMappingURL=app-form-auto-complete.js.map