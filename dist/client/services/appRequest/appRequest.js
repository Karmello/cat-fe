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
exports.fetch = exports.getAbortController = void 0;
const services_1 = require("client/services");
const utils_1 = require("client/utils");
const API_PATH = process.env.API_PATH;
const getAbortController = (timeout // in seconds
) => {
    const controller = new AbortController();
    controller.signal.addEventListener('abort', () => {
        (0, services_1.displayRequestTimeoutError)();
    });
    const timeoutId = setTimeout(() => {
        controller.abort();
        clearTimeout(timeoutId);
    }, timeout * 1000);
    return {
        signal: controller.signal,
        clear: () => {
            clearTimeout(timeoutId);
        },
    };
};
exports.getAbortController = getAbortController;
const fetch = (input_1, init_1, ...args_1) => __awaiter(void 0, [input_1, init_1, ...args_1], void 0, function* (input, init, minReqTimeMs = utils_1.MIN_REQ_TIME_MS) {
    var _a;
    const timestamp = Date.now();
    const res = yield global.fetch(API_PATH + input, Object.assign(Object.assign({}, init), { headers: Object.assign(Object.assign({}, init.headers), { language: ((_a = (0, services_1.getLocalLastUserConfig)()) === null || _a === void 0 ? void 0 : _a.lang) || utils_1.DEFAULT_LANG }) }));
    if (process.env.NODE_ENV !== 'test' &&
        minReqTimeMs > 0 &&
        Date.now() - timestamp < minReqTimeMs) {
        yield new Promise(resolve => setTimeout(resolve, minReqTimeMs - (Date.now() - timestamp)));
    }
    return res;
});
exports.fetch = fetch;
//# sourceMappingURL=appRequest.js.map