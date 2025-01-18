"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const react_query_1 = require("@tanstack/react-query");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const utils_1 = require("cat-shared/utils");
const components_1 = require("client/components");
const services_1 = require("client/services");
const api_1 = require("client/api");
const hooks_1 = require("client/hooks");
const stats_1 = __importDefault(require("./Stats/stats"));
const users_list_1 = __importDefault(require("./UsersList/users-list"));
const home_page_module_scss_1 = __importDefault(require("./home-page.module.scss"));
const API_PATH = process.env.API_PATH;
const HomePage = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const queryClient = (0, react_query_1.useQueryClient)();
    const { setBrowseQuestionsPageState, authUser } = (0, hooks_1.useAppContext)();
    const { showQuestionModal } = (0, hooks_1.useModalDialogContext)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const stats = (0, api_1.useGetStats)();
    const topQuestions = (0, api_1.useGetTopQuestions)({
        showQuestionModal,
        onError: err => {
            if (err === null || err === void 0 ? void 0 : err.msg) {
                (0, services_1.displaySnackBar)(err.msg);
            }
        },
    });
    (0, react_1.useEffect)(() => {
        if (showQuestionModal) {
            queryClient.cancelQueries([API_PATH + utils_1.ApiUrlPath.GetQuestions, utils_1.Filter.Top]);
        }
    }, [showQuestionModal, queryClient]);
    return (0, react_1.useMemo)(() => {
        const onLatestSurveysClick = () => {
            setBrowseQuestionsPageState(state => (Object.assign(Object.assign({}, state), { tabKey: authUser ? utils_1.Filter.NotAnswered : utils_1.Filter.All, user: authUser || null, pageNo: 1 })));
            navigateTo({ path: '/browse' });
        };
        return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: home_page_module_scss_1.default.topSection, children: [(0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppImage, { src: (0, services_1.getAssetUrl)('cat-bot-small.jpg'), width: "250px", height: "250px", rounded: true, alt: "logo" }) }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGridLayout, { justifyContent: "space-around", alignItems: "center", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: "Can Answer That ?", size: "xxlarge", isHeader: true }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "success", text: t('homePage.latestSurveys.button'), onClick: onLatestSurveysClick })] }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (0, jsx_runtime_1.jsx)(stats_1.default, { stats: stats.data })] })] }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "large" }), (0, jsx_runtime_1.jsx)(users_list_1.default, {}), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, {}), (0, jsx_runtime_1.jsx)(components_1.QuestionsList, { questionsData: topQuestions.data, title: t('homePage.topQuestions.header'), isLoading: topQuestions.isLoading, isFetching: topQuestions.isFetching, pageSize: utils_1.READ_TOP_QUESTIONS_MAX })] }));
    }, [
        stats.data,
        topQuestions.data,
        topQuestions.isLoading,
        topQuestions.isFetching,
        t,
        authUser,
        navigateTo,
        setBrowseQuestionsPageState,
    ]);
};
exports.default = HomePage;
//# sourceMappingURL=home-page.js.map