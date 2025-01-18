"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const utils_1 = require("client/utils");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const login_form_1 = __importDefault(require("./LoginForm/login-form"));
const register_form_1 = __importDefault(require("./RegisterForm/register-form"));
const recover_password_form_1 = __importDefault(require("./RecoverPasswordForm/recover-password-form"));
const AuthPage = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { authForm } = (0, hooks_1.useAppContext)();
    const APP_SEGMENT_CONFIG = (0, react_1.useMemo)(() => {
        return {
            [utils_1.FormName.AuthenticationForm]: {
                text: t('authPage.login.header'),
                iconProps: { name: 'USER_CIRCLE' },
            },
            [utils_1.FormName.RegistrationForm]: {
                text: t('authPage.register.header'),
                iconProps: { name: 'USER_PLUS' },
            },
            [utils_1.FormName.RecoverPasswordForm]: {
                text: t('authPage.recover.header'),
                iconProps: { name: 'UNLOCK' },
            },
        };
    }, [t]);
    return ((0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppSegment, { maxWidth: "small", centered: true, headerProps: APP_SEGMENT_CONFIG[authForm], children: [authForm !== utils_1.FormName.RegistrationForm && ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppImage, { src: (0, services_1.getAssetUrl)('cat-bot-small.jpg'), width: "250px", height: "250px", alt: "logo", centered: true, rounded: true }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, {}), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, {})] })), authForm == utils_1.FormName.AuthenticationForm && (0, jsx_runtime_1.jsx)(login_form_1.default, {}), authForm === utils_1.FormName.RegistrationForm && (0, jsx_runtime_1.jsx)(register_form_1.default, {}), authForm === utils_1.FormName.RecoverPasswordForm && (0, jsx_runtime_1.jsx)(recover_password_form_1.default, {})] }));
};
exports.default = AuthPage;
//# sourceMappingURL=auth-page.js.map