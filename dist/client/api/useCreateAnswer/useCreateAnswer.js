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
const values_1 = __importDefault(require("lodash/values"));
const utils_1 = require("cat-shared/utils");
const services_1 = require("client/services");
exports.default = () => {
    const createAnswer = (_a) => __awaiter(void 0, [_a], void 0, function* ({ questionId, formValues }) {
        const token = (0, services_1.getLocalAuthUser)().token;
        const selectedIndexes = [];
        (0, values_1.default)(formValues.votes).forEach((selected, i) => selected && selectedIndexes.push(i));
        const abortController = (0, services_1.getAbortController)(25);
        const res = yield (0, services_1.fetch)(utils_1.ApiUrlPath.CreateAnswer + '?' + new URLSearchParams({ questionId }), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', [utils_1.X_AUTH_TOKEN]: token || '' },
            body: JSON.stringify(selectedIndexes),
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
    return (0, react_query_1.useMutation)(createAnswer);
};
//# sourceMappingURL=useCreateAnswer.js.map