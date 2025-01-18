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
exports.default = ({ onSuccess }) => {
    const registerUser = (formValues) => __awaiter(void 0, void 0, void 0, function* () {
        const abortController = (0, services_1.getAbortController)(25);
        const res = yield (0, services_1.fetch)(utils_1.ApiUrlPath.RegisterUser, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formValues),
            signal: abortController.signal,
        });
        abortController.clear();
        if (res.ok) {
            const token = res.headers.get(utils_1.X_AUTH_TOKEN);
            const body = (yield res.json());
            (0, services_1.setLocalAuthUser)({ id: body.user._id.toString(), token });
            return Promise.resolve(body);
        }
        else {
            const err = (yield res.json());
            return Promise.reject(err);
        }
    });
    return (0, react_query_1.useMutation)(registerUser, {
        onSuccess,
    });
};
//# sourceMappingURL=useRegisterUser.js.map