"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_hook_form_1 = require("react-hook-form");
const react_i18next_1 = require("react-i18next");
const lodash_1 = require("lodash");
const utils_1 = require("cat-shared/utils");
const api_1 = require("client/api");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const utils_2 = require("client/utils");
const username_input_1 = __importDefault(require("./fields/username-input"));
const password_input_1 = __importDefault(require("./fields/password-input"));
const app_form_1 = __importDefault(require("client/ui-building-blocks/AppForm/app-form"));
const LoginForm = () => {
    const { t, i18n } = (0, react_i18next_1.useTranslation)();
    const { setBrowseQuestionsPageState, setAuthUser, redirectQuestionId, setRedirectQuestionId, setAuthForm, } = (0, hooks_1.useAppContext)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const { mutateAsync: authenticate, isLoading: isAuthenticating } = (0, api_1.useAuthenticateUser)({
        authType: 'CREDENTIALS',
        onSuccess: data => {
            const lastUserConfig = (0, services_1.getLocalLastUserConfig)();
            const html = document.querySelector('html');
            html.setAttribute('data-theme', (lastUserConfig === null || lastUserConfig === void 0 ? void 0 : lastUserConfig.theme) || utils_2.DEFAULT_THEME);
            i18n.changeLanguage((lastUserConfig === null || lastUserConfig === void 0 ? void 0 : lastUserConfig.lang) || utils_2.DEFAULT_LANG);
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
                navigateTo({ path: '/home' });
            }
        },
        onError: err => {
            if (err === null || err === void 0 ? void 0 : err.msg) {
                (0, services_1.displaySnackBar)(err.msg);
            }
        },
    });
    const form = (0, react_hook_form_1.useForm)({
        mode: 'onChange',
        defaultValues: {
            username: '',
            password: '',
        },
    });
    const { handleSubmit, reset, formState: { errors, isDirty }, } = form;
    const onClearClick = () => {
        reset();
    };
    const onForgotPasswordClick = () => {
        setAuthForm(utils_2.FormName.RecoverPasswordForm);
        window.scrollTo(0, 0);
    };
    const onSubmit = handleSubmit((data) => __awaiter(void 0, void 0, void 0, function* () {
        return authenticate({
            credentials: data,
        }).catch(() => null);
    }));
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(react_hook_form_1.FormProvider, Object.assign({}, form, { children: (0, jsx_runtime_1.jsxs)(app_form_1.default, { onSubmit: onSubmit, children: [(0, jsx_runtime_1.jsx)(username_input_1.default, { isLoading: isAuthenticating }), (0, jsx_runtime_1.jsx)(password_input_1.default, { isLoading: isAuthenticating }), (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { size: "small", fullWidth: "mobile", alignment: "verticalMobile", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", text: t('common.buttons.submit'), type: "submit", loading: isAuthenticating, disabled: !isDirty || !(0, lodash_1.isEmpty)(errors) }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", text: t('common.buttons.clear'), type: "reset", disabled: isAuthenticating || (!isDirty && (0, lodash_1.isEmpty)(errors)), onClick: onClearClick })] })] }) })), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { border: true, size: "large" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "warning", text: t('authPage.login.forgotPassword'), disabled: isAuthenticating, onClick: onForgotPasswordClick, position: "center", size: "small" })] }));
};
exports.default = LoginForm;
//# sourceMappingURL=login-form.js.map