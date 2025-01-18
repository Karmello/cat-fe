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
exports.useGetProposedQuestions = void 0;
const react_query_1 = require("@tanstack/react-query");
const utils_1 = require("cat-shared/utils");
const services_1 = require("client/services");
const useGetProposedQuestions = () => {
    const getProposedQuestions = () => __awaiter(void 0, void 0, void 0, function* () {
        const token = (0, services_1.getLocalAuthUser)().token;
        const abortController = (0, services_1.getAbortController)(25);
        const res = yield (0, services_1.fetch)(utils_1.ApiUrlPath.GetProposedQuestions, {
            headers: { 'Content-Type': 'application/json', [utils_1.X_AUTH_TOKEN]: token || '' },
            signal: abortController.signal,
        });
        abortController.clear();
        if (res.ok) {
            const body = (yield res.json());
            body.data.sort((a, b) => a.createdAt - b.createdAt);
            return Promise.resolve(body);
        }
        else {
            const err = (yield res.json());
            return Promise.reject(err);
        }
    });
    return (0, react_query_1.useQuery)([utils_1.ApiUrlPath.GetProposedQuestions], getProposedQuestions, {
        enabled: false,
        keepPreviousData: true,
        cacheTime: 0,
    });
};
exports.useGetProposedQuestions = useGetProposedQuestions;
//# sourceMappingURL=useGetProposedQuestions.js.map