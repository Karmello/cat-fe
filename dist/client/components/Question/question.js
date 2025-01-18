"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const react_swipeable_1 = require("react-swipeable");
const react_query_1 = require("@tanstack/react-query");
const isEmpty_1 = __importDefault(require("lodash/isEmpty"));
const ui_building_blocks_1 = require("client/ui-building-blocks");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const Question_1 = require("client/components/Question");
const report_question_modal_1 = __importDefault(require("./ReportQuestionModal/report-question-modal"));
const delete_question_modal_1 = __importDefault(require("./DeleteQuestionModal/delete-question-modal"));
const Question = ({ question = null, previewMode = false, isFetchingQuestion = false, isFetchingAnswers = false, refetchQuestion = null, }) => {
    var _a, _b;
    const { pathname } = (0, react_router_dom_1.useLocation)();
    const queryClient = (0, react_query_1.useQueryClient)();
    const { authUser } = (0, hooks_1.useAppContext)();
    // mobile swipe handlers
    const swipeHandlers = (0, react_swipeable_1.useSwipeable)({
        onSwipedLeft: () => {
            var _a;
            (_a = document.getElementById('question-nav-next')) === null || _a === void 0 ? void 0 : _a.click();
        },
        onSwipedRight: () => {
            var _a;
            (_a = document.getElementById('question-nav-prev')) === null || _a === void 0 ? void 0 : _a.click();
        },
    });
    // const question = questionData?.data[0]
    // managing sockets
    (0, react_1.useEffect)(() => {
        if (!previewMode) {
            if ((question === null || question === void 0 ? void 0 : question.answeredStats) && !(0, isEmpty_1.default)(question === null || question === void 0 ? void 0 : question.answeredStats)) {
                (0, services_1.startQuestionSocket)(queryClient, question._id.toString());
            }
            else {
                (0, services_1.stopQuestionSocket)();
            }
        }
    }, [previewMode, queryClient, question === null || question === void 0 ? void 0 : question._id, question === null || question === void 0 ? void 0 : question.answeredStats]);
    if (previewMode) {
        return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "xsmall" }), (0, jsx_runtime_1.jsx)(Question_1.QuestionMeta, { question: question }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "medium" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: question.text, size: "large" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (0, jsx_runtime_1.jsx)(Question_1.QuestionSubmitForm, { question: question, previewMode: true })] }));
    }
    else {
        const questionId = ((_a = question === null || question === void 0 ? void 0 : question._id) === null || _a === void 0 ? void 0 : _a.toString()) || null;
        const hasBeenAnswered = authUser && question && ((_b = question === null || question === void 0 ? void 0 : question.answeredStats) === null || _b === void 0 ? void 0 : _b.byRequestor.length) > 0;
        const useSwipeHandlers = ['/home', '/browse', '/random'].includes(pathname);
        return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppLoader, { active: isFetchingQuestion || !questionId, children: (0, jsx_runtime_1.jsxs)("div", Object.assign({}, (useSwipeHandlers ? swipeHandlers : {}), { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "xsmall" }), (0, jsx_runtime_1.jsx)(Question_1.QuestionMeta, { question: question }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "medium" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: question === null || question === void 0 ? void 0 : question.text, size: "large" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppLoader, { active: isFetchingAnswers, children: hasBeenAnswered ? ((0, jsx_runtime_1.jsx)(Question_1.QuestionVoteResults, { question: question })) : ((0, jsx_runtime_1.jsx)(Question_1.QuestionSubmitForm, { question: question, previewMode: previewMode, onSubmitSuccess: refetchQuestion })) }), (0, jsx_runtime_1.jsx)(report_question_modal_1.default, { questionId: questionId }), (0, jsx_runtime_1.jsx)(delete_question_modal_1.default, { questionId: questionId })] })) }));
    }
};
exports.default = Question;
//# sourceMappingURL=question.js.map