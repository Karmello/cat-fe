"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_router_dom_1 = require("react-router-dom");
const react_query_1 = require("@tanstack/react-query");
const react_i18next_1 = require("react-i18next");
const services_1 = require("client/services");
const api_1 = require("client/api");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const DeleteQuestionModal = ({ questionId }) => {
    const queryClient = (0, react_query_1.useQueryClient)();
    const { t } = (0, react_i18next_1.useTranslation)();
    const { pathname } = (0, react_router_dom_1.useLocation)();
    const { navigateTo, goToCleanRoute } = (0, hooks_1.usePage)();
    const { setListActiveQuestionId } = (0, hooks_1.useAppContext)();
    const { showDeleteQuestionModal, toggleDeleteQuestionModal } = (0, hooks_1.useModalDialogContext)();
    const { mutateAsync: deleteQuestion, isLoading: isDeleting } = (0, api_1.useDeleteQuestion)({
        onSuccess: data => {
            setListActiveQuestionId(null);
            toggleDeleteQuestionModal(false);
            if (data === null || data === void 0 ? void 0 : data.msg) {
                (0, services_1.displaySnackBar)(data.msg);
            }
            setTimeout(() => {
                if (pathname === '/question') {
                    navigateTo({ path: '/browse' });
                }
                else {
                    goToCleanRoute(true);
                }
            });
        },
        onError: err => {
            setListActiveQuestionId(null);
            toggleDeleteQuestionModal(false);
            if (err === null || err === void 0 ? void 0 : err.msg) {
                (0, services_1.displaySnackBar)(err.msg);
            }
        },
    });
    if (!showDeleteQuestionModal)
        return null;
    const onDelete = () => {
        deleteQuestion({
            questionId,
        });
    };
    const onCloseClick = () => {
        if (!queryClient.isFetching() && !queryClient.isMutating()) {
            toggleDeleteQuestionModal(false);
        }
    };
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppModalDialog, { size: "tiny", open: showDeleteQuestionModal, onClose: onCloseClick, Header: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('app.modals.deleteQuestion.header'), iconProps: { name: 'CLOSE' }, dividing: true }), Content: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('app.modals.deleteQuestion.description') }), Actions: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { position: "center", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "error", size: "small", text: t('common.buttons.delete'), loading: isDeleting, onClick: onDelete }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "outlined", size: "small", text: t('common.buttons.cancel'), disabled: isDeleting, onClick: onCloseClick })] }) }));
};
exports.default = DeleteQuestionModal;
//# sourceMappingURL=delete-question-modal.js.map