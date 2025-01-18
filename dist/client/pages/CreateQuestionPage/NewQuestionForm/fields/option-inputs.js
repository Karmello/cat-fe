"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const times_1 = __importDefault(require("lodash/times"));
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const OptionInputs = ({ isLoading }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { control, watch, formState: { errors }, } = (0, react_hook_form_1.useFormContext)();
    const numOfOptions = watch('numOfOptions');
    return (0, times_1.default)(numOfOptions, (i) => {
        return ((0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: `options.${i + 1}`, rules: {
                required: t('common.validation.required'),
            }, render: ({ field: { value, onChange } }) => {
                var _a, _b;
                return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormInput, { value: value, onChange: onChange, label: t('createQuestionPage.fields.answerNumber', { n: i + 1 }), maxLength: utils_1.ANSWER_INPUT_MAX_LENGTH, disabled: isLoading, error: String(((_b = (_a = errors === null || errors === void 0 ? void 0 : errors.options) === null || _a === void 0 ? void 0 : _a[i + 1]) === null || _b === void 0 ? void 0 : _b.message) || '') }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" })] }));
            } }, i));
    });
};
exports.default = OptionInputs;
//# sourceMappingURL=option-inputs.js.map