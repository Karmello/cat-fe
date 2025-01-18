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
const utils_1 = require("cat-shared/utils");
const services_1 = require("client/services");
exports.default = ({ authType, onSuccess, onError }) => {
    const authenticateUser = (_a) => __awaiter(void 0, [_a], void 0, function* ({ credentials, token = '' }) {
        const abortController = (0, services_1.getAbortController)(25);
        const res = yield (0, services_1.fetch)(utils_1.ApiUrlPath.AuthenticateUser, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', [utils_1.X_AUTH_TOKEN]: token },
            body: credentials ? JSON.stringify(credentials) : null,
            signal: abortController.signal,
        });
        abortController.clear();
        if (res.ok) {
            const token = res.headers.get(utils_1.X_AUTH_TOKEN);
            const body = (yield res.json());
            (0, services_1.setLocalAuthUser)({ id: body.user._id.toString(), token, isAdmin: body.isAdmin });
            return Promise.resolve(body);
        }
        else {
            (0, services_1.removeLocalAuthUser)();
            const err = (yield res.json());
            return Promise.reject(err);
        }
    });
    return (0, react_query_1.useMutation)([utils_1.ApiUrlPath.AuthenticateUser, authType], authenticateUser, {
        onSuccess,
        onError,
    });
};
//# sourceMappingURL=useAuthenticateUser.js.map