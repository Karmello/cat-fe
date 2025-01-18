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
const react_query_1 = require("@tanstack/react-query");
const react_router_dom_1 = require("react-router-dom");
const qs_1 = __importDefault(require("qs"));
const utils_1 = require("cat-shared/utils");
const services_1 = require("client/services");
exports.default = () => {
    const { search } = (0, react_router_dom_1.useLocation)();
    const { _id } = qs_1.default.parse(search.substring(1));
    const getUserActivity = () => __awaiter(void 0, void 0, void 0, function* () {
        const token = (0, services_1.getLocalAuthUser)().token;
        const abortController = (0, services_1.getAbortController)(25);
        const res = yield (0, services_1.fetch)(utils_1.ApiUrlPath.GetUserActivity + '?' + new URLSearchParams({ _id: String(_id) }), {
            headers: { 'Content-Type': 'application/json', [utils_1.X_AUTH_TOKEN]: token || '' },
            signal: abortController.signal,
        });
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
    return (0, react_query_1.useQuery)([utils_1.ApiUrlPath.GetUserActivity], getUserActivity, {
        cacheTime: 0,
    });
};
//# sourceMappingURL=useGetUserActivity.js.map