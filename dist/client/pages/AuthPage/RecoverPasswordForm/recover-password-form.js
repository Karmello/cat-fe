"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("client/utils");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const api_1 = require("client/api");
const services_1 = require("client/services");
const email_input_1 = __importDefault(require("./fields/email-input"));
const new_password_input_1 = __importDefault(require("./fields/new-password-input"));
const RecoverPasswordForm = () => {
    const [apiErrors, setApiErrors] = (0, react_1.useState)(null);
    const { t } = (0, react_i18next_1.useTranslation)();
    const { recoverPassToken, setRecoverPassToken, setAuthForm } = (0, hooks_1.useAppContext)();
    const { mutateAsync: getRecoveryLink, isLoading: isGettingRecoveryLink, isSuccess: getRecoveryLinkSuccess, } = (0, api_1.useGetRecoveryLink)();
    const { mutateAsync: recoverPassword, isLoading: isRecoveringPassword } = (0, api_1.useRecoverPassword)();
    const handleGetRecoveryLink = (values) => {
        return getRecoveryLink(values).then(data => {
            (0, services_1.startRecoverEmailSocket)(values.email, setRecoverPassToken);
            if (data === null || data === void 0 ? void 0 : data.msg) {
                (0, services_1.displaySnackBar)(data.msg);
            }
        });
    };
    const handleRecoverPassword = (formValues) => {
        return recoverPassword({ formValues, token: recoverPassToken }).then(data => {
            setRecoverPassToken('');
            setAuthForm(utils_1.FormName.AuthenticationForm);
            if (data === null || data === void 0 ? void 0 : data.msg) {
                (0, services_1.displaySnackBar)(data.msg);
            }
        });
    };
    const form = (0, react_hook_form_1.useForm)({
        mode: 'onChange',
        defaultValues: {
            email: '',
            newPassword: '',
        },
    });
    const { handleSubmit, reset, formState: { isDirty }, } = form;
    const onClearClick = () => {
        reset();
        setApiErrors(null);
    };
    const onCloseClick = () => {
        (0, services_1.killRecoverEmailSocket)();
        setRecoverPassToken('');
        setAuthForm(utils_1.FormName.AuthenticationForm);
        window.scrollTo(0, 0);
    };
    const handleApiError = err => {
        if (err === null || err === void 0 ? void 0 : err.valErr) {
            setApiErrors((0, services_1.parseApiErrors)(err === null || err === void 0 ? void 0 : err.valErr));
        }
    };
    const isLoading = isGettingRecoveryLink || isRecoveringPassword;
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(react_hook_form_1.FormProvider, Object.assign({}, form, { children: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppForm, { onSubmit: handleSubmit(data => {
                        return !recoverPassToken
                            ? handleGetRecoveryLink(data).catch(handleApiError)
                            : handleRecoverPassword(data).catch(handleApiError);
                    }), children: [(0, jsx_runtime_1.jsx)(email_input_1.default, { getRecoveryLinkSuccess: getRecoveryLinkSuccess, apiErrors: apiErrors, isLoading: isLoading }), (0, jsx_runtime_1.jsx)(new_password_input_1.default, { isLoading: isLoading, getRecoveryLinkSuccess: getRecoveryLinkSuccess }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { size: "small", fullWidth: "mobile", alignment: "verticalMobile", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", text: recoverPassToken ? t('common.buttons.save') : t('common.buttons.submit'), loading: isLoading, disabled: !isDirty || (!recoverPassToken && getRecoveryLinkSuccess), type: "submit" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", text: t('common.buttons.clear'), onClick: onClearClick, disabled: isLoading || !isDirty || (!recoverPassToken && getRecoveryLinkSuccess), type: "reset" })] })] }) })), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { border: true, size: "large" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "success", size: "small", text: t('common.buttons.back'), disabled: isLoading, onClick: onCloseClick, iconName: "CHEVRON_LEFT", position: "center" })] }));
};
exports.default = RecoverPasswordForm;
//# sourceMappingURL=recover-password-form.js.map