"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const react_google_recaptcha_1 = __importDefault(require("react-google-recaptcha"));
const isEmpty_1 = __importDefault(require("lodash/isEmpty"));
const utils_1 = require("cat-shared/utils");
const utils_2 = require("client/utils");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const api_1 = require("client/api");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const components_1 = require("client/components");
const password_input_1 = __importDefault(require("./fields/password-input"));
const register_form_module_scss_1 = __importDefault(require("./register-form.module.scss"));
const RegisterForm = () => {
    const { t, i18n } = (0, react_i18next_1.useTranslation)();
    const [apiErrors, setApiErrors] = (0, react_1.useState)(null);
    const [recaptchaSelected, setRecaptchaSelected] = (0, react_1.useState)(false);
    const { setBrowseQuestionsPageState, setAuthUser, setRedirectQuestionId, redirectQuestionId, setAuthForm, } = (0, hooks_1.useAppContext)();
    const { recaptchaSiteKey } = (0, hooks_1.useEnvContext)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const form = (0, react_hook_form_1.useForm)({
        mode: 'onChange',
        defaultValues: {
            email: '',
            username: '',
            password: '',
            dateOfBirth: null,
            country: '',
            sex: '',
        },
    });
    const { handleSubmit, reset, formState: { isDirty, errors }, } = form;
    const { mutateAsync: register, isLoading: isRegistering } = (0, api_1.useRegisterUser)({
        onSuccess: data => {
            if (data.user.config.confirmed) {
                setBrowseQuestionsPageState(state => (Object.assign(Object.assign({}, state), { tabKey: utils_1.Filter.NotAnswered })));
            }
            setAuthUser(data.user);
            (0, services_1.startUserSocket)(data.user._id.toString());
            if (redirectQuestionId) {
                navigateTo({ path: '/question', query: { _id: redirectQuestionId } });
                setRedirectQuestionId(null);
            }
            else {
                navigateTo({ path: '/profile?_id=' + data.user._id });
            }
        },
    });
    const onClearClick = () => {
        reset();
        setApiErrors(null);
    };
    const onLoginClick = () => {
        setAuthForm(utils_2.FormName.AuthenticationForm);
        window.scrollTo(0, 0);
    };
    const onRecaptchaChange = () => {
        setRecaptchaSelected(!recaptchaSelected);
    };
    const onSubmit = handleSubmit(data => {
        return register(Object.assign(Object.assign({}, data), { dateOfBirth: new Date(data.dateOfBirth).toISOString().split('T')[0] })).catch(err => {
            if (err === null || err === void 0 ? void 0 : err.valErr) {
                setApiErrors((0, services_1.parseApiErrors)(err.valErr));
            }
        });
    });
    const currentTheme = (0, services_1.getLocalLastUserConfig)().theme || utils_2.DEFAULT_THEME;
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(react_hook_form_1.FormProvider, Object.assign({}, form, { children: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppForm, { onSubmit: onSubmit, children: [(0, jsx_runtime_1.jsx)("div", { className: register_form_module_scss_1.default.recaptchaContainer, children: (0, jsx_runtime_1.jsx)(react_google_recaptcha_1.default, { sitekey: recaptchaSiteKey, theme: currentTheme, hl: i18n.language, onChange: onRecaptchaChange }) }), (0, jsx_runtime_1.jsx)(components_1.NewEmailInput, { isLoading: isRegistering, apiErrors: apiErrors }), (0, jsx_runtime_1.jsx)(components_1.NewUsernameInput, { isLoading: isRegistering, apiErrors: apiErrors }), (0, jsx_runtime_1.jsx)(password_input_1.default, { isLoading: isRegistering }), (0, jsx_runtime_1.jsx)(components_1.DateOfBirthPicker, { isLoading: isRegistering }), (0, jsx_runtime_1.jsx)(components_1.CountryAutocomplete, { isLoading: isRegistering }), (0, jsx_runtime_1.jsx)(components_1.SexCheckbox, { isLoading: isRegistering }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { size: "small", fullWidth: "mobile", alignment: "verticalMobile", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", text: t('common.buttons.submit'), onClick: onSubmit, loading: isRegistering, disabled: !recaptchaSelected }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", type: "reset", text: t('common.buttons.clear'), onClick: onClearClick, disabled: isRegistering || (!isDirty && (0, isEmpty_1.default)(errors)) })] })] }) })), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { border: true, size: "large" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('authPage.register.alreadyHaveAnAccount'), centered: true, size: "small", marginBottom: "xsmall" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "success", text: t('authPage.register.login'), onClick: onLoginClick, position: "center", size: "small" })] }));
};
exports.default = RegisterForm;
//# sourceMappingURL=register-form.js.map