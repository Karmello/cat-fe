"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionContextMenu = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const react_router_dom_1 = require("react-router-dom");
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const QuestionContextMenu = ({ question = null, isDisabled }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { pathname } = (0, react_router_dom_1.useLocation)();
    const { toggleReportQuestionModal, toggleDeleteQuestionModal } = (0, hooks_1.useModalDialogContext)();
    const { authUser, browseQuestionsPageState } = (0, hooks_1.useAppContext)();
    const accountStatus = (0, services_1.getAccountStatus)(authUser);
    let isDeletable = false;
    let isReportable = false;
    if (authUser && question) {
        if ((0, services_1.isAccountFull)(accountStatus)) {
            isDeletable =
                authUser._id === question.creatorId &&
                    pathname === '/browse' &&
                    browseQuestionsPageState.tabKey === utils_1.Filter.Created;
            isReportable = authUser._id !== question.creatorId;
        }
    }
    const MENU_ITEMS = [
        {
            label: t('question.contextMenu.items.report'),
            onClick: () => {
                if (isReportable) {
                    toggleReportQuestionModal(true);
                }
            },
            hide: !isReportable,
        },
        {
            label: t('question.contextMenu.items.delete'),
            onClick: () => {
                if (isDeletable) {
                    toggleDeleteQuestionModal(true);
                }
            },
            hide: !isDeletable,
        },
    ];
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppContextMenu, { items: MENU_ITEMS, isDisabled: isDisabled, pointing: "top right" }));
};
exports.QuestionContextMenu = QuestionContextMenu;
//# sourceMappingURL=question-context-menu.js.map