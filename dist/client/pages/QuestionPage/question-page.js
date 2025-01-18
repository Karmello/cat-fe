"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const react_i18next_1 = require("react-i18next");
const qs_1 = __importDefault(require("qs"));
const ui_building_blocks_1 = require("client/ui-building-blocks");
const components_1 = require("client/components");
const api_1 = require("client/api");
const Question_1 = require("client/components/Question");
const QuestionPage = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { search } = (0, react_router_dom_1.useLocation)();
    const _id = qs_1.default.parse(search.substring(1))._id;
    const { data, isLoading, isFetching, refetch: fetchQuestion, } = (0, api_1.useGetQuestion)({ questionId: _id });
    (0, react_1.useEffect)(() => {
        fetchQuestion();
    }, [fetchQuestion]);
    const question = (data === null || data === void 0 ? void 0 : data.data[0]) || null;
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { maxWidth: "medium", centered: true, headerProps: {
            text: t('question.header'),
            iconProps: { name: 'QUESTION_CIRCLE' },
            marginBottom: 'xsmall',
            rightSlot: ((0, jsx_runtime_1.jsx)(Question_1.QuestionContextMenu, { question: question, isDisabled: isLoading || isFetching || !question })),
        }, children: (0, jsx_runtime_1.jsx)(components_1.Question, { question: question, isFetchingQuestion: isLoading || isFetching }) }));
};
exports.default = QuestionPage;
//# sourceMappingURL=question-page.js.map