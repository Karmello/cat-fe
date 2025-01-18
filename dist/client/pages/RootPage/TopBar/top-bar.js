"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_router_dom_1 = require("react-router-dom");
const classnames_1 = __importDefault(require("classnames"));
const semantic_imports_1 = require("client/semantic-imports");
const hooks_1 = require("client/hooks");
const services_1 = require("client/services");
const top_bar_mobile_1 = __importDefault(require("./top-bar-mobile"));
const top_bar_desktop_1 = __importDefault(require("./top-bar-desktop"));
const top_bar_module_scss_1 = __importDefault(require("./top-bar.module.scss"));
require("./top-bar.scss");
const TopBar = () => {
    const { pathname, search } = (0, react_router_dom_1.useLocation)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const { authUser, setRedirectQuestionId, setAuthForm } = (0, hooks_1.useAppContext)();
    const accountStatus = (0, services_1.getAccountStatus)(authUser);
    const getOnClickHandler = (path, action) => {
        if (path === '/auth' && pathname === '/question') {
            setRedirectQuestionId(search.split('=')[1]);
        }
        return () => {
            if (path === '/auth' && action) {
                setAuthForm(action);
            }
            navigateTo({
                path,
                query: path === '/profile' ? { _id: authUser._id.toString() } : null,
            });
        };
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: (0, classnames_1.default)('appTopBar', top_bar_module_scss_1.default.topBarContainer), children: [(0, jsx_runtime_1.jsx)("div", { className: top_bar_module_scss_1.default.mobile, children: (0, jsx_runtime_1.jsx)(semantic_imports_1.Menu, { inverted: true, borderless: true, fluid: true, className: top_bar_module_scss_1.default.topBar, children: (0, jsx_runtime_1.jsx)(top_bar_mobile_1.default, { accountStatus: accountStatus, getOnClickHandler: getOnClickHandler }) }) }), (0, jsx_runtime_1.jsx)("div", { className: top_bar_module_scss_1.default.desktop, children: (0, jsx_runtime_1.jsx)(semantic_imports_1.Menu, { inverted: true, borderless: true, fluid: true, className: top_bar_module_scss_1.default.topBar, children: (0, jsx_runtime_1.jsx)(top_bar_desktop_1.default, { accountStatus: accountStatus, getOnClickHandler: getOnClickHandler }) }) })] }));
};
exports.default = TopBar;
//# sourceMappingURL=top-bar.js.map