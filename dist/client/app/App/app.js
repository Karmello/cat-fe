"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const react_query_devtools_1 = require("@tanstack/react-query-devtools");
const react_query_1 = require("@tanstack/react-query");
const utils_1 = require("cat-shared/utils");
const pages_1 = require("client/pages");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const data_manager_1 = require("client/data-manager");
const App = () => {
    const navigate = (0, react_router_dom_1.useNavigate)();
    const { pathname } = (0, react_router_dom_1.useLocation)();
    const { setAuthUser, setSettingsPageState, setBrowseQuestionsPageState } = (0, hooks_1.useAppContext)();
    const { closeAllModals } = (0, hooks_1.useModalDialogContext)();
    const onSettled = (data, err) => {
        var _a, _b;
        const token = services_1.getLocalAuthUser === null || services_1.getLocalAuthUser === void 0 ? void 0 : (0, services_1.getLocalAuthUser)().token;
        if ((token && ((_a = err === null || err === void 0 ? void 0 : err.msg) === null || _a === void 0 ? void 0 : _a.code) === utils_1.AppMsgCode.AuthenticationFailed) ||
            (!token && ((_b = err === null || err === void 0 ? void 0 : err.msg) === null || _b === void 0 ? void 0 : _b.code) === utils_1.AppMsgCode.IllegalAction)) {
            (0, services_1.removeLocalAuthUser)();
            setSettingsPageState({ tabNo: 1 });
            setBrowseQuestionsPageState(state => (Object.assign(Object.assign({}, state), { tabKey: utils_1.Filter.All, user: null, categories: [], search: '', pageNo: 1 })));
            setAuthUser(null);
            closeAllModals();
            navigate('/auth');
            (0, services_1.displaySnackBar)(err.msg);
        }
    };
    const queryClient = (0, react_1.useMemo)(() => {
        return new react_query_1.QueryClient({
            defaultOptions: {
                queries: {
                    refetchOnWindowFocus: false,
                    retry: false,
                    onSettled,
                },
                mutations: {
                    retry: false,
                    onSettled,
                },
            },
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    if (process.env.NODE_ENV === 'development') {
        if (pathname === '/ui') {
            return (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppUiPreview, {});
        }
    }
    const localAuthUser = services_1.getLocalAuthUser === null || services_1.getLocalAuthUser === void 0 ? void 0 : (0, services_1.getLocalAuthUser)();
    if (pathname === '/data' &&
        localAuthUser &&
        localAuthUser.token &&
        Boolean(localAuthUser.isAdmin)) {
        return ((0, jsx_runtime_1.jsx)(react_query_1.QueryClientProvider, { client: queryClient, children: (0, jsx_runtime_1.jsx)(data_manager_1.DataManager, {}) }));
    }
    return ((0, jsx_runtime_1.jsxs)(react_query_1.QueryClientProvider, { client: queryClient, children: [(0, jsx_runtime_1.jsxs)("div", { id: "App", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSnackBar, {}), (0, jsx_runtime_1.jsx)(pages_1.RootPage, {})] }), (0, jsx_runtime_1.jsx)(react_query_devtools_1.ReactQueryDevtools, {})] }));
};
exports.default = App;
//# sourceMappingURL=app.js.map