"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const components_1 = require("client/components");
const Question_1 = require("client/components/Question");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const api_1 = require("client/api");
const RandomQuestionPage = () => {
    var _a;
    const { t } = (0, react_i18next_1.useTranslation)();
    const { randomQuestionIndex, setRandomQuestionIndex } = (0, hooks_1.useAppContext)();
    const { data: randomIdsData, refetch: fetchRandomIds, isLoading: isLoadingRandomIds, isFetching: isFetchingRandomIds, } = (0, api_1.useGetRandomQuestionsIds)({
        onSuccess: data => {
            if (data.data.length) {
                setRandomQuestionIndex(0);
            }
        },
        onError: err => {
            if (err === null || err === void 0 ? void 0 : err.msg) {
                (0, services_1.displaySnackBar)(err.msg);
            }
        },
    });
    (0, react_1.useEffect)(() => {
        setRandomQuestionIndex(null);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    (0, react_1.useEffect)(() => {
        if (randomQuestionIndex === null ||
            randomQuestionIndex > (randomIdsData === null || randomIdsData === void 0 ? void 0 : randomIdsData.data.length) - 1) {
            fetchRandomIds();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [randomQuestionIndex]);
    const questionId = randomQuestionIndex !== null ? randomIdsData === null || randomIdsData === void 0 ? void 0 : randomIdsData.data[randomQuestionIndex] : null;
    const isGettingIds = isLoadingRandomIds || isFetchingRandomIds;
    const { data: getQuestionData, isLoading: isLoadingQuestion, isFetching: isFetchingQuestion, refetch: fetchQuestion, } = (0, api_1.useGetQuestion)({ questionId });
    const isGettingQuestion = isLoadingQuestion || isFetchingQuestion;
    const question = ((_a = getQuestionData === null || getQuestionData === void 0 ? void 0 : getQuestionData.data) === null || _a === void 0 ? void 0 : _a[0]) || null;
    (0, react_1.useEffect)(() => {
        if (questionId) {
            fetchQuestion();
        }
    }, [fetchQuestion, questionId]);
    const onNextBtnClick = (0, react_1.useCallback)(() => {
        if (!isGettingQuestion) {
            setRandomQuestionIndex(randomQuestionIndex + 1);
        }
    }, [setRandomQuestionIndex, isGettingQuestion, randomQuestionIndex]);
    return ((0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppSegment, { maxWidth: "medium", centered: true, headerProps: {
            text: t('randomQuestionPage.header'),
            iconProps: { name: 'RANDOM' },
            marginBottom: 'xsmall',
            rightSlot: ((0, jsx_runtime_1.jsx)(Question_1.QuestionContextMenu, { question: question, isDisabled: isGettingIds || isGettingQuestion || !question })),
        }, children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { "data-testid": "question-nav-next", id: "question-nav-next", variant: "outlined", text: t('common.buttons.next'), position: "right", iconName: "CHEVRON_RIGHT", iconPosition: "right", onClick: onNextBtnClick, loading: isGettingQuestion }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (isGettingIds || questionId) && ((0, jsx_runtime_1.jsx)(components_1.Question, { question: question, refetchQuestion: fetchQuestion })), randomIdsData && randomIdsData.data.length === 0 && !isGettingIds && ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('common.info.nothingToDisplay'), centered: true, marginBottom: "xsmall" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { text: t('common.buttons.refresh'), onClick: fetchRandomIds, position: "center", loading: isGettingIds })] }))] }));
};
exports.default = RandomQuestionPage;
//# sourceMappingURL=random-question-page.js.map