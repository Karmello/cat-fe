"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const react_i18next_1 = require("react-i18next");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const hooks_1 = require("client/hooks");
const utils_1 = require("client/utils");
const AuthInfo = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { pathname } = (0, react_router_dom_1.useLocation)();
    const { authUser, authForm, setAuthForm } = (0, hooks_1.useAppContext)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const onRegisterBtnClick = (0, react_1.useCallback)(() => {
        setAuthForm(utils_1.FormName.RegistrationForm);
        navigateTo({ path: '/auth' });
    }, [setAuthForm, navigateTo]);
    return ((0, jsx_runtime_1.jsxs)("div", { style: { height: '80px', border: '1px solid transparent' }, children: [!authUser && (pathname !== '/auth' || authForm !== utils_1.FormName.RegistrationForm) ? ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "xxsmall" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "outlined", text: t('rootPage.topBar.dontHaveAnAccount'), position: "center", size: "small", onClick: onRegisterBtnClick }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "medium" })] })) : null, authUser ? ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "xxsmall" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('rootPage.topBar.loggedInAs') + ' ' + authUser.username, centered: true, size: "small", marginBottom: "medium" })] })) : null] }));
};
exports.default = AuthInfo;
//# sourceMappingURL=auth-info.js.map