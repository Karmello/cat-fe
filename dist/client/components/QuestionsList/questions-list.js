"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const react_router_dom_1 = require("react-router-dom");
const components_1 = require("client/components");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const hooks_1 = require("client/hooks");
const question_list_item_1 = __importDefault(require("./question-list-item"));
const QuestionsList = ({ questionsData = { count: 0, data: [] }, isLoading, isFetching, pageSize, title, activePage, }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { pathname } = (0, react_router_dom_1.useLocation)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const { listActiveQuestionId, setBrowseQuestionsPageState } = (0, hooks_1.useAppContext)();
    const { showQuestionModal, toggleQuestionModal, closeAllModals } = (0, hooks_1.useModalDialogContext)();
    (0, react_1.useEffect)(() => {
        if (listActiveQuestionId) {
            toggleQuestionModal(true);
        }
        else {
            closeAllModals();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [listActiveQuestionId]);
    const onPageChange = (pageNo) => {
        if (!isLoading && !isFetching) {
            setBrowseQuestionsPageState(state => (Object.assign(Object.assign({}, state), { pageNo })));
        }
    };
    const renderItem = (item) => {
        const onItemClick = () => {
            if (!isLoading && !isFetching) {
                navigateTo({
                    path: pathname,
                    query: { questionId: item._id.toString() },
                    preventScroll: true,
                });
            }
        };
        return ((0, jsx_runtime_1.jsx)(question_list_item_1.default, { activePage: activePage, item: item, isFetching: isLoading || isFetching, onItemClick: onItemClick }, item._id.toString()));
    };
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppList, { data: questionsData, renderItem: renderItem, title: title, isLoading: isLoading, isFetching: isFetching, noItemsMsg: t('common.info.nothingToDisplay'), pageSize: pageSize, activePage: activePage, gridLayoutVariant: "grid", onPageChange: onPageChange }), (0, jsx_runtime_1.jsx)(components_1.QuestionModal, { questionsData: questionsData, question: questionsData.data.find(q => q._id.toString() === listActiveQuestionId), open: showQuestionModal })] }));
};
exports.default = QuestionsList;
//# sourceMappingURL=questions-list.js.map