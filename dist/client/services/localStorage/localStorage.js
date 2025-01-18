"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLocalLastUserConfig = exports.getLocalUserConfig = exports.getLocalAuthUser = exports.removeLocalAuthUser = exports.setLocalUserConfig = exports.setLocalAuthUser = void 0;
const get_1 = __importDefault(require("lodash/get"));
const set_1 = __importDefault(require("lodash/set"));
const unset_1 = __importDefault(require("lodash/unset"));
const ROOT_KEY = 'cat-app';
const getRootConfig = () => {
    let value;
    try {
        value = window.localStorage.getItem(ROOT_KEY);
    }
    catch (_a) {
        value = null;
    }
    return value;
};
const getLocalValue = (path) => {
    const rootConfig = getRootConfig();
    const currentValue = JSON.parse(rootConfig) || {};
    return (0, get_1.default)(currentValue, path, null);
};
const setLocalValue = (path, value) => {
    const rootConfig = getRootConfig();
    const currentValue = JSON.parse(rootConfig) || {};
    window.localStorage.setItem(ROOT_KEY, JSON.stringify((0, set_1.default)(currentValue, path, value)));
};
const removeLocalItem = (path) => {
    const rootConfig = getRootConfig();
    const currentValue = JSON.parse(rootConfig) || {};
    (0, unset_1.default)(currentValue, path);
    window.localStorage.setItem(ROOT_KEY, JSON.stringify(currentValue));
};
const setLocalAuthUser = ({ id, token, isAdmin, }) => {
    setLocalValue('authUser.id', id);
    setLocalValue('authUser.token', token);
    if (isAdmin) {
        setLocalValue('authUser.isAdmin', 'true');
    }
};
exports.setLocalAuthUser = setLocalAuthUser;
const setLocalUserConfig = (id, lang, theme) => {
    if (lang) {
        setLocalValue(`users.${id}.lang`, lang);
    }
    if (theme) {
        setLocalValue(`users.${id}.theme`, theme);
    }
};
exports.setLocalUserConfig = setLocalUserConfig;
const removeLocalAuthUser = () => {
    removeLocalItem('authUser.token');
    removeLocalItem('authUser.isAdmin');
};
exports.removeLocalAuthUser = removeLocalAuthUser;
const getLocalAuthUser = () => {
    return getLocalValue('authUser') || {};
};
exports.getLocalAuthUser = getLocalAuthUser;
const getLocalUserConfig = (id) => {
    return getLocalValue(`users.${id}`) || {};
};
exports.getLocalUserConfig = getLocalUserConfig;
const getLocalLastUserConfig = () => {
    const user = (0, exports.getLocalAuthUser)();
    return (user === null || user === void 0 ? void 0 : user.id) ? (0, exports.getLocalUserConfig)(user.id) : {};
};
exports.getLocalLastUserConfig = getLocalLastUserConfig;
//# sourceMappingURL=localStorage.js.map