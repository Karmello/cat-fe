"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useModalDialogContext = exports.ModalDialogContextProvider = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const ModalDialogContext = (0, react_1.createContext)({});
const ModalDialogContextProvider = ({ children, value }) => {
    const [showNoAccessModal, toggleNoAccessModal] = (0, react_1.useState)((value === null || value === void 0 ? void 0 : value.showNoAccessModal) || false);
    const [showDeleteQuestionModal, toggleDeleteQuestionModal] = (0, react_1.useState)(false);
    const [showReportQuestionModal, toggleReportQuestionModal] = (0, react_1.useState)(false);
    const [showDeleteAccountModal, toggleDeleteAccountModal] = (0, react_1.useState)(false);
    const [showQuestionModal, toggleQuestionModal] = (0, react_1.useState)(false);
    const closeAllModals = () => {
        toggleNoAccessModal(false);
        toggleDeleteQuestionModal(false);
        toggleReportQuestionModal(false);
        toggleDeleteAccountModal(false);
        toggleQuestionModal(false);
    };
    return ((0, jsx_runtime_1.jsx)(ModalDialogContext.Provider, { value: {
            showNoAccessModal,
            toggleNoAccessModal,
            showDeleteAccountModal,
            toggleDeleteAccountModal,
            showReportQuestionModal,
            toggleReportQuestionModal,
            showDeleteQuestionModal,
            toggleDeleteQuestionModal,
            showQuestionModal,
            toggleQuestionModal,
            closeAllModals,
        }, children: children }));
};
exports.ModalDialogContextProvider = ModalDialogContextProvider;
const useModalDialogContext = () => {
    return (0, react_1.useContext)(ModalDialogContext);
};
exports.useModalDialogContext = useModalDialogContext;
//# sourceMappingURL=useModalDialogContext.js.map