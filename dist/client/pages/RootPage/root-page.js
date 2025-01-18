"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const react_i18next_1 = require("react-i18next");
const qs_1 = __importDefault(require("qs"));
const utils_1 = require("cat-shared/utils");
const utils_2 = require("client/utils");
const api_1 = require("client/api");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const components_1 = require("client/components");
const hooks_1 = require("client/hooks");
const pages_1 = require("client/pages");
const services_1 = require("client/services");
const top_bar_1 = __importDefault(require("./TopBar/top-bar"));
const footer_1 = __importDefault(require("./Footer/footer"));
const auth_info_1 = __importDefault(require("./AuthInfo/auth-info"));
const account_activation_msg_1 = __importDefault(require("./AccountActivationMsg/account-activation-msg"));
const page_container_1 = __importDefault(require("./PageContainer/page-container"));
const root_page_module_scss_1 = __importDefault(require("./root-page.module.scss"));
const RootPage = () => {
    const { t, i18n } = (0, react_i18next_1.useTranslation)();
    const { pathname, search } = (0, react_router_dom_1.useLocation)();
    const { navigateTo, checkQueryParams, PATHS } = (0, hooks_1.usePage)();
    const { isAppLoading, setIsAppLoading, recoverPassToken, setBrowseQuestionsPageState, setAuthUser, authUser, setListActiveQuestionId, } = (0, hooks_1.useAppContext)();
    const { showQuestionModal, toggleQuestionModal } = (0, hooks_1.useModalDialogContext)();
    const { mutateAsync: authenticate } = (0, api_1.useAuthenticateUser)({
        authType: 'TOKEN',
        onSuccess: data => {
            const lastUserConfig = (0, services_1.getLocalLastUserConfig)();
            const html = document.querySelector('html');
            html.setAttribute('data-theme', (lastUserConfig === null || lastUserConfig === void 0 ? void 0 : lastUserConfig.theme) || utils_2.DEFAULT_THEME);
            i18n.changeLanguage((lastUserConfig === null || lastUserConfig === void 0 ? void 0 : lastUserConfig.lang) || utils_2.DEFAULT_LANG);
            if (data.user.config.confirmed) {
                setBrowseQuestionsPageState(state => (Object.assign(Object.assign({}, state), { tabKey: utils_1.Filter.NotAnswered })));
            }
            setAuthUser(data.user);
            if (['/', '/auth'].includes(pathname) || !PATHS.includes(pathname)) {
                navigateTo({ path: '/home' });
            }
        },
        onError: err => {
            navigateTo({ path: '/auth' });
            if (err === null || err === void 0 ? void 0 : err.msg) {
                (0, services_1.displaySnackBar)(err.msg);
            }
        },
    });
    (0, react_1.useEffect)(() => {
        const token = (0, services_1.getLocalAuthUser)().token;
        if (!token) {
            const lastUserConfig = (0, services_1.getLocalLastUserConfig)();
            i18n.changeLanguage((lastUserConfig === null || lastUserConfig === void 0 ? void 0 : lastUserConfig.lang) || utils_2.DEFAULT_LANG);
            if (['/', '/profile', '/settings'].includes(pathname) ||
                !PATHS.includes(pathname)) {
                setTimeout(() => {
                    setIsAppLoading(false);
                    navigateTo({ path: '/home' });
                }, utils_2.MIN_REQ_TIME_MS);
            }
            else {
                setTimeout(() => {
                    setIsAppLoading(false);
                }, utils_2.MIN_REQ_TIME_MS);
            }
        }
        else {
            authenticate({
                token,
            }).then(data => {
                (0, services_1.startUserSocket)(data.user._id.toString());
                setIsAppLoading(false);
            }, () => {
                setIsAppLoading(false);
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    (0, react_1.useEffect)(() => {
        if (!recoverPassToken) {
            (0, services_1.killRecoverEmailSocket)();
        }
    }, [recoverPassToken]);
    (0, react_1.useEffect)(() => {
        if (!['/home', '/browse', '/question'].includes(pathname) || !showQuestionModal) {
            (0, services_1.stopQuestionSocket)();
        }
    }, [pathname, showQuestionModal]);
    (0, react_1.useEffect)(() => {
        const valid = checkQueryParams(pathname, search);
        if (valid) {
            const { _id, questionId } = qs_1.default.parse(search.substring(1));
            if (['/home', '/browse'].includes(pathname)) {
                if (questionId) {
                    setListActiveQuestionId(questionId);
                }
                else {
                    setListActiveQuestionId(null);
                }
            }
            else if (pathname === '/create') {
                toggleQuestionModal(Boolean(_id));
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search]);
    return (0, react_1.useMemo)(() => {
        if (isAppLoading) {
            return (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppLoader, { absolute: true });
        }
        if (['/', '/auth'].includes(pathname) && authUser) {
            navigateTo({ path: '/home', replace: true });
            return null;
        }
        else if (['/', '/profile', '/settings'].includes(pathname) && !authUser) {
            navigateTo({ path: '/auth', replace: true });
            return null;
        }
        return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDimmer, {}), (0, jsx_runtime_1.jsx)(components_1.NoAccessModal, {}), (0, jsx_runtime_1.jsxs)("div", { className: root_page_module_scss_1.default.rootPage, children: [(0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(top_bar_1.default, {}) }), (0, jsx_runtime_1.jsxs)("div", { className: root_page_module_scss_1.default.mainContent, children: [(0, jsx_runtime_1.jsx)(auth_info_1.default, {}), (0, jsx_runtime_1.jsxs)(page_container_1.default, { children: [(0, jsx_runtime_1.jsx)(account_activation_msg_1.default, {}), (0, jsx_runtime_1.jsxs)(react_router_dom_1.Routes, { children: [(0, jsx_runtime_1.jsx)(react_router_dom_1.Route, { path: "/auth", element: (0, jsx_runtime_1.jsx)(pages_1.AuthPage, {}) }), (0, jsx_runtime_1.jsx)(react_router_dom_1.Route, { path: "/profile", element: (0, jsx_runtime_1.jsx)(pages_1.ProfilePage, {}) }), (0, jsx_runtime_1.jsx)(react_router_dom_1.Route, { path: "/settings", element: (0, jsx_runtime_1.jsx)(pages_1.SettingsPage, {}) }), (0, jsx_runtime_1.jsx)(react_router_dom_1.Route, { path: "/question", element: (0, jsx_runtime_1.jsx)(pages_1.QuestionPage, {}) }), (0, jsx_runtime_1.jsx)(react_router_dom_1.Route, { path: "/home", element: (0, jsx_runtime_1.jsx)(pages_1.HomePage, {}) }), (0, jsx_runtime_1.jsx)(react_router_dom_1.Route, { path: "/browse", element: (0, jsx_runtime_1.jsx)(pages_1.BrowseQuestionsPage, {}) }), (0, jsx_runtime_1.jsx)(react_router_dom_1.Route, { path: "/random", element: (0, jsx_runtime_1.jsx)(pages_1.RandomQuestionPage, {}) }), (0, jsx_runtime_1.jsx)(react_router_dom_1.Route, { path: "/create", element: (0, jsx_runtime_1.jsx)(pages_1.CreateQuestionPage, {}) }), (0, jsx_runtime_1.jsx)(react_router_dom_1.Route, { path: "/about", element: (0, jsx_runtime_1.jsx)(pages_1.AboutPage, {}) }), (0, jsx_runtime_1.jsx)(react_router_dom_1.Route, { path: "/", element: null })] })] })] }), pathname !== '/about' && (0, jsx_runtime_1.jsx)(footer_1.default, {})] })] }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname, isAppLoading, t]);
};
exports.default = RootPage;
//# sourceMappingURL=root-page.js.map