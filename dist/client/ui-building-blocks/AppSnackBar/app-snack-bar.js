"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_toastify_1 = require("react-toastify");
const hooks_1 = require("client/hooks");
require("./app-snack-bar.scss");
const AppSnackBar = () => {
    const { toggleQuestionModal } = (0, hooks_1.useModalDialogContext)();
    return ((0, jsx_runtime_1.jsx)("div", { className: "appSnackBar", onClick: () => {
            toggleQuestionModal(false);
        }, children: (0, jsx_runtime_1.jsx)(react_toastify_1.ToastContainer, { theme: "colored", position: "bottom-right", autoClose: 3000, hideProgressBar: true, closeButton: false, closeOnClick: true }) }));
};
exports.default = AppSnackBar;
//# sourceMappingURL=app-snack-bar.js.map