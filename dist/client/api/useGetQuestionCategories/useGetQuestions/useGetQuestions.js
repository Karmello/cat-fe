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
Object.defineProperty(exports, "__esModule", { value: true });
const react_query_1 = require("@tanstack/react-query");
const react_router_dom_1 = require("react-router-dom");
const utils_1 = require("cat-shared/utils");
const utils_2 = require("client/utils");
const services_1 = require("client/services");
exports.default = (args) => {
    const { pathname } = (0, react_router_dom_1.useLocation)();
    const getParams = () => {
        const { filter, user, categories, search, pageNo } = args.params;
        const params = {};
        params.pageNo = String(pageNo);
        params.filter = filter;
        if (categories.length > 0) {
            params.categories = categories.join('_');
        }
        if (search) {
            params.search = search;
        }
        if (user) {
            params.userId = user._id.toString();
        }
        return params;
    };
    const getQuestions = () => __awaiter(void 0, void 0, void 0, function* () {
        const token = (0, services_1.getLocalAuthUser)().token;
        const abortController = (0, services_1.getAbortController)(25);
        const res = yield (0, services_1.fetch)(utils_1.ApiUrlPath.GetQuestions + '?' + new URLSearchParams(getParams()), {
            headers: { 'Content-Type': 'application/json', [utils_1.X_AUTH_TOKEN]: token || '' },
            signal: abortController.signal,
        }, 0);
        abortController.clear();
        if (res.ok) {
            const body = (yield res.json());
            return Promise.resolve(body);
        }
        else {
            const err = (yield res.json());
            return Promise.reject(err);
        }
    });
    return (0, react_query_1.useQuery)([utils_1.ApiUrlPath.GetQuestions, args.params], getQuestions, {
        enabled: pathname === '/browse' && !args.showQuestionModal,
        keepPreviousData: true,
        cacheTime: 0,
        refetchInterval: utils_2.TEN_MINUTES_IN_MS,
        refetchIntervalInBackground: true,
        onSuccess: args.onSuccess,
        onError: args.onError,
    });
};
//# sourceMappingURL=useGetQuestions.js.map