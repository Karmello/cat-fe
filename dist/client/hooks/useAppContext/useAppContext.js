"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAppContext = exports.AppContextProvider = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const utils_1 = require("cat-shared/utils");
const utils_2 = require("client/utils");
const AppContext = (0, react_1.createContext)({});
const AppContextProvider = ({ children }) => {
    const [isAppLoading, setIsAppLoading] = (0, react_1.useState)(true);
    const [showAppDimmer, setShowAppDimmer] = (0, react_1.useState)(false);
    const [authForm, setAuthForm] = (0, react_1.useState)(utils_2.FormName.AuthenticationForm);
    const [listActiveQuestionId, setListActiveQuestionId] = (0, react_1.useState)(null);
    const [randomQuestionIndex, setRandomQuestionIndex] = (0, react_1.useState)(null);
    const [recoverPassToken, setRecoverPassToken] = (0, react_1.useState)('');
    const [redirectQuestionId, setRedirectQuestionId] = (0, react_1.useState)(null);
    const [accountStatus, setAccountStatus] = (0, react_1.useState)(null);
    const [settingsPageState, setSettingsPageState] = (0, react_1.useState)({
        tabNo: 1,
    });
    const [browseQuestionsPageState, setBrowseQuestionsPageState] = (0, react_1.useState)({
        tabKey: utils_1.Filter.NotAnswered,
        user: null,
        pageNo: 1,
        categories: [],
        search: '',
    });
    const [authUser, setAuthUser] = (0, react_1.useState)(null);
    return ((0, jsx_runtime_1.jsx)(AppContext.Provider, { value: {
            isAppLoading,
            setIsAppLoading,
            showAppDimmer,
            setShowAppDimmer,
            authForm,
            setAuthForm,
            listActiveQuestionId,
            setListActiveQuestionId,
            randomQuestionIndex,
            setRandomQuestionIndex,
            recoverPassToken,
            setRecoverPassToken,
            redirectQuestionId,
            setRedirectQuestionId,
            accountStatus,
            setAccountStatus,
            settingsPageState,
            setSettingsPageState,
            browseQuestionsPageState,
            setBrowseQuestionsPageState,
            authUser,
            setAuthUser,
        }, children: children }));
};
exports.AppContextProvider = AppContextProvider;
const useAppContext = () => {
    return (0, react_1.useContext)(AppContext);
};
exports.useAppContext = useAppContext;
//# sourceMappingURL=useAppContext.js.map