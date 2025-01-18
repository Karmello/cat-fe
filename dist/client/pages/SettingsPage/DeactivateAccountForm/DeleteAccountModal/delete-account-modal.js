"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const services_1 = require("client/services");
const api_1 = require("client/api");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const DeleteAccountModal = ({ onClose }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { showDeleteAccountModal } = (0, hooks_1.useModalDialogContext)();
    const { isFetching, refetch: getDeactivationLink } = (0, api_1.useGetDeactivationLink)({
        onSuccess: data => {
            onClose();
            if (data === null || data === void 0 ? void 0 : data.msg) {
                (0, services_1.displaySnackBar)(data.msg);
            }
        },
        onError: err => {
            onClose();
            if (err === null || err === void 0 ? void 0 : err.msg) {
                (0, services_1.displaySnackBar)(err.msg);
            }
        },
    });
    const onProceedClick = () => {
        getDeactivationLink();
    };
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppModalDialog, { size: "tiny", open: showDeleteAccountModal, onClose: onClose, Header: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('app.modals.deleteAccount.header'), iconProps: { name: 'WARNING_SIGN' }, dividing: true, dividerProps: { size: 'xsmall' } }), Content: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('app.modals.deleteAccount.content') }), Actions: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGroup, { position: "center", children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "error", size: "small", text: t('common.buttons.proceed'), loading: isFetching, onClick: onProceedClick }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "outlined", size: "small", text: t('common.buttons.cancel'), disabled: isFetching, onClick: onClose })] }) }));
};
exports.default = DeleteAccountModal;
//# sourceMappingURL=delete-account-modal.js.map