"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionModalNav = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const react_router_dom_1 = require("react-router-dom");
const utils_1 = require("cat-shared/utils");
const utils_2 = require("client/utils");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const QuestionModalNav = ({ questionsData = { count: 0, data: [] }, questionId, isDisabled = false, }) => {
    var _a;
    const { t } = (0, react_i18next_1.useTranslation)();
    const { pathname } = (0, react_router_dom_1.useLocation)();
    const [currentIndex, setCurrentIndex] = (0, react_1.useState)(-1);
    const { navigateTo } = (0, hooks_1.usePage)();
    const { browseQuestionsPageState } = (0, hooks_1.useAppContext)();
    const { pageNo } = browseQuestionsPageState;
    (0, react_1.useEffect)(() => {
        if (questionId && questionsData) {
            if (pathname === '/home') {
                setCurrentIndex(questionsData.data.findIndex(q => q._id === questionId));
            }
            else if (pathname === '/browse') {
                setCurrentIndex(questionsData.data.findIndex(q => q._id === questionId) +
                    (pageNo - 1) * utils_1.READ_QUESTIONS_MAX);
            }
        }
    }, [pathname, pageNo, questionId, questionsData, questionsData === null || questionsData === void 0 ? void 0 : questionsData.data]);
    if (currentIndex === -1 || !questionsData || questionsData.count <= 1)
        return null;
    const onNavigate = (direction) => {
        var _a;
        if (isDisabled) {
            return;
        }
        (_a = document.getElementById('submit-form-reset-btn')) === null || _a === void 0 ? void 0 : _a.click();
        const currentIndex = questionsData.data.findIndex(q => q._id === questionId);
        let newIndex;
        if (direction === utils_2.Direction.Prev) {
            if (currentIndex > 0) {
                newIndex = currentIndex - 1;
            }
            else {
                newIndex = questionsData.data.length - 1;
            }
        }
        else {
            if (currentIndex < questionsData.data.length - 1) {
                newIndex = currentIndex + 1;
            }
            else {
                newIndex = 0;
            }
        }
        navigateTo({
            path: pathname,
            query: { questionId: questionsData.data[newIndex]._id.toString() },
            preventScroll: true,
        });
    };
    const onNavPrevClick = () => {
        onNavigate(utils_2.Direction.Prev);
    };
    const onNavNextClick = () => {
        onNavigate(utils_2.Direction.Next);
    };
    const totalPages = Math.ceil(questionsData.count / utils_1.READ_QUESTIONS_MAX);
    const current = currentIndex + 1;
    const total = questionsData.count;
    if (!((_a = questionsData === null || questionsData === void 0 ? void 0 : questionsData.data) === null || _a === void 0 ? void 0 : _a.find(q => q._id.toString() === questionId))) {
        return null;
    }
    return ((0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { position: "right", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", iconName: "CHEVRON_LEFT", size: "small", onClick: onNavPrevClick, id: "question-nav-prev" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", size: "small", text: totalPages > 1
                    ? t('question.nav.info_page', { pageNo, current, total })
                    : t('question.nav.info', { current, total }) }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "blank", iconName: "CHEVRON_RIGHT", size: "small", onClick: onNavNextClick, id: "question-nav-next" })] }));
};
exports.QuestionModalNav = QuestionModalNav;
//# sourceMappingURL=question-modal-nav.js.map