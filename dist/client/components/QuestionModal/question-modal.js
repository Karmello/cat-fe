"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const react_router_dom_1 = require("react-router-dom");
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const components_1 = require("client/components");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const helpers_1 = require("client/helpers");
const api_1 = require("client/api");
const QuestionModalNav_1 = require("./QuestionModalNav");
const QuestionModal = ({ questionsData = { count: 0, data: [] }, question = null, open, loading = false, }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { pathname } = (0, react_router_dom_1.useLocation)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const { toggleQuestionModal } = (0, hooks_1.useModalDialogContext)();
    const questionId = (question === null || question === void 0 ? void 0 : question._id.toString()) || null;
    const { data: getQuestionData, refetch: fetchQuestion, isLoading: isLoadingQuestion, isFetching: isFetchingQuestion, } = (0, api_1.useGetQuestion)({
        questionId,
    });
    (0, react_1.useEffect)(() => {
        if (questionId) {
            refetchQuestion();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [questionId]);
    const refetchQuestion = () => __awaiter(void 0, void 0, void 0, function* () {
        return fetchQuestion().then(res => {
            var _a;
            if (res.isError && ((_a = res.error) === null || _a === void 0 ? void 0 : _a.msg)) {
                toggleQuestionModal(false);
                (0, services_1.displaySnackBar)(res.error.msg);
                setTimeout(() => {
                    navigateTo({ path: '/home' });
                });
            }
        });
    });
    const onCopyLinkBtnClick = () => {
        const href = window.location.origin + '/question?_id=' + question._id;
        (0, helpers_1.copyToClipboard)(href);
        (0, services_1.displaySnackBar)({
            type: utils_1.AppMsgType.Info,
            text: t('question.contextMenu.msgs.linkCopied'),
        });
    };
    const onOpenBtnClick = () => {
        const href = window.location.origin + '/question?_id=' + question._id;
        window.open(href);
    };
    const onClose = () => {
        navigateTo({ path: pathname, preventScroll: true });
    };
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppModalDialog, { open: open, loading: loading, size: "small", onClose: onClose, Header: (0, jsx_runtime_1.jsx)(QuestionModalNav_1.QuestionModalNav, { questionsData: questionsData, questionId: question === null || question === void 0 ? void 0 : question._id.toString() }), Content: (0, jsx_runtime_1.jsx)(components_1.Question, { question: (getQuestionData === null || getQuestionData === void 0 ? void 0 : getQuestionData.data[0]) || question, isFetchingAnswers: isLoadingQuestion || isFetchingQuestion, refetchQuestion: refetchQuestion }), Actions: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { fullWidth: "mobile", alignment: "horizontal", position: "right", gapSize: "xsmall", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { text: t('common.buttons.copyLink'), disabled: !question, iconName: "COPY_OUTLINE", onClick: onCopyLinkBtnClick, size: "small", variant: "blank" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { text: t('common.buttons.newTab'), disabled: !question, iconName: "SHARE_SQUARE", onClick: onOpenBtnClick, size: "small", variant: "blank" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "dark", text: t('common.buttons.close'), onClick: onClose, size: "small" })] }) }));
};
exports.default = QuestionModal;
//# sourceMappingURL=question-modal.js.map