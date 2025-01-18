"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const isEmpty_1 = __importDefault(require("lodash/isEmpty"));
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const FormPreview = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { control, handleSubmit, formState: { isDirty, errors }, reset, } = (0, react_hook_form_1.useForm)({
        defaultValues: {
            firstName: '',
            lastName: '',
            gender: 'female',
            dateOfBirth: '',
        },
    });
    const onSubmit = handleSubmit(data => {
        alert(JSON.stringify(data, undefined, 4));
    });
    const onClear = () => {
        reset();
    };
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { headerProps: { text: 'Registration', marginBottom: 'small' }, children: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppForm, { onSubmit: onSubmit, children: [(0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "firstName", rules: {
                        required: t('common.validation.required'),
                    }, render: ({ field: { value, onChange } }) => {
                        var _a;
                        return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormInput, { label: "First name", value: value, onChange: onChange, error: (_a = errors.firstName) === null || _a === void 0 ? void 0 : _a.message }));
                    } }), (0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "lastName", rules: {
                        required: t('common.validation.required'),
                    }, render: ({ field: { value, onChange } }) => {
                        var _a;
                        return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormInput, { label: "Last name", value: value, onChange: onChange, error: (_a = errors.lastName) === null || _a === void 0 ? void 0 : _a.message }));
                    } }), (0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "gender", rules: {
                        required: t('common.validation.required'),
                    }, render: ({ field: { value, onChange } }) => {
                        var _a;
                        return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppFormSelect, { label: "Gender", value: value, options: [
                                { value: 'female', text: 'Female' },
                                { value: 'male', text: 'Male' },
                            ], onChange: onChange, error: (_a = errors.gender) === null || _a === void 0 ? void 0 : _a.message }));
                    } }), (0, jsx_runtime_1.jsx)(react_hook_form_1.Controller, { control: control, name: "dateOfBirth", rules: {
                        required: t('common.validation.required'),
                    }, render: ({ field: { value, onChange } }) => {
                        var _a;
                        return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDatePicker, { label: "Date of birth", value: value, minDate: new Date(utils_1.USER_MIN_DATE_OF_BIRTH), onChange: onChange, error: (_a = errors.dateOfBirth) === null || _a === void 0 ? void 0 : _a.message }));
                    } }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { fullWidth: true, children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { text: "Submit" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { text: "Clear", variant: "outlined", disabled: !isDirty && (0, isEmpty_1.default)(errors), onClick: onClear })] })] }) }));
};
exports.default = FormPreview;
//# sourceMappingURL=form-preview.js.map