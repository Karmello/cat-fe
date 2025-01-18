"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.displaySomethingWentWrongError = exports.displayRequestTimeoutError = exports.displaySnackBar = void 0;
const react_toastify_1 = require("react-toastify");
const i18n_1 = __importDefault(require("client/dictionary/i18n"));
const { t } = i18n_1.default;
const displaySnackBar = ({ code, type, text }) => {
    if (code) {
        react_toastify_1.toast[type](t(`apiMsgs.${code}`));
    }
    else {
        react_toastify_1.toast[type](text);
    }
};
exports.displaySnackBar = displaySnackBar;
const displayRequestTimeoutError = () => {
    react_toastify_1.toast.error(t('common.errors.requestTimeout'));
};
exports.displayRequestTimeoutError = displayRequestTimeoutError;
const displaySomethingWentWrongError = () => {
    react_toastify_1.toast.error(t('common.errors.somethingWentWrong'));
};
exports.displaySomethingWentWrongError = displaySomethingWentWrongError;
//# sourceMappingURL=snackBar.js.map