"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_router_dom_1 = require("react-router-dom");
const keys_1 = __importDefault(require("lodash/keys"));
const qs_1 = __importDefault(require("qs"));
const PATHS = [
    '/',
    '/auth',
    '/home',
    '/browse',
    '/random',
    '/create',
    '/question',
    '/profile',
    '/settings',
    '/about',
];
const ALLOWED_SEARCH_PARAMS = {
    _id: ['/profile', '/question', '/create'],
    questionId: ['/home', '/browse'],
};
exports.default = () => {
    const navigate = (0, react_router_dom_1.useNavigate)();
    const { pathname, search } = (0, react_router_dom_1.useLocation)();
    const navigateTo = ({ path, query, replace = false, preventScroll = false, }) => {
        let finalPath = path;
        if (query)
            finalPath += `?${qs_1.default.stringify(query)}`;
        if (finalPath !== pathname + search) {
            navigate(finalPath, { replace });
            if (!preventScroll) {
                window.scroll(0, 0);
            }
        }
    };
    const goToCleanRoute = (preventScroll) => {
        navigateTo({ path: pathname, preventScroll });
    };
    const checkQueryParams = (path, search) => {
        const params = qs_1.default.parse(search.substring(1));
        const paramsKeys = (0, keys_1.default)(params);
        const allowedParamsKeys = (0, keys_1.default)(ALLOWED_SEARCH_PARAMS);
        const query = {};
        let replaceUrl = false;
        paramsKeys.forEach(k => {
            const allowed = allowedParamsKeys.includes(k) && ALLOWED_SEARCH_PARAMS[k].includes(path);
            if (allowed) {
                query[k] = params[k];
            }
            else {
                replaceUrl = true;
            }
        });
        if (replaceUrl) {
            navigateTo({ path, query, replace: true, preventScroll: true });
        }
        return !replaceUrl;
    };
    return {
        navigateTo,
        goToCleanRoute,
        checkQueryParams,
        PATHS,
    };
};
//# sourceMappingURL=usePage.js.map