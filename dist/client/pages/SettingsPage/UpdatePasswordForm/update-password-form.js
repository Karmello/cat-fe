"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const react_hook_form_1 = require("react-hook-form");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const services_1 = require("client/services");
const api_1 = require("client/api");
const current_password_input_1 = __importDefault(require("./fields/current-password-input"));
const new_password_input_1 = __importDefault(require("./fields/new-password-input"));
const UpdatePasswordForm = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const [apiErrors, setApiErrors] = (0, react_1.useState)(null);
    const { mutateAsync: updatePassword, isLoading: isUpdatingPassword } = (0, api_1.useUpdatePassword)();
    const form = (0, react_hook_form_1.useForm)({
        mode: 'onChange',
        defaultValues: {
            currentPassword: '',
            newPassword: '',
        },
    });
    const { handleSubmit, formState: { isDirty }, reset, setError, } = form;
    const onSubmit = handleSubmit(data => {
        return updatePassword(data).then(data => {
            reset();
            if (data === null || data === void 0 ? void 0 : data.msg) {
                (0, services_1.displaySnackBar)(data.msg);
            }
        }, err => {
            if (err === null || err === void 0 ? void 0 : err.valErr) {
                setApiErrors((0, services_1.parseApiErrors)(err === null || err === void 0 ? void 0 : err.valErr));
            }
        });
    });
    const onClearBtnClick = () => {
        if (!isUpdatingPassword) {
            reset();
            setApiErrors(null);
        }
    };
    (0, react_1.useEffect)(() => {
        if (apiErrors) {
            Object.keys(apiErrors).forEach((key) => {
                setError(key, {
                    message: t(`apiValidationErrors.${apiErrors[key]}`),
                });
            });
        }
    }, [t, apiErrors, setError]);
    return ((0, jsx_runtime_1.jsx)(react_hook_form_1.FormProvider, Object.assign({}, form, { children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { centered: true, maxWidth: "small", children: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppForm, { onSubmit: onSubmit, children: [(0, jsx_runtime_1.jsx)(current_password_input_1.default, { isLoading: isUpdatingPassword }), (0, jsx_runtime_1.jsx)(new_password_input_1.default, { isLoading: isUpdatingPassword }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { fullWidth: "mobile", alignment: "verticalMobile", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", text: t('common.buttons.save'), type: "submit", disabled: !isDirty, loading: isUpdatingPassword }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", text: t('common.buttons.clear'), disabled: !isDirty || isUpdatingPassword, onClick: e => {
                                    e.preventDefault();
                                    onClearBtnClick();
                                } })] })] }) }) })));
};
exports.default = UpdatePasswordForm;
//# sourceMappingURL=update-password-form.js.map