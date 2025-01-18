"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const hooks_1 = require("client/hooks");
const services_1 = require("client/services");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const NoAccessModal = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { authUser } = (0, hooks_1.useAppContext)();
    const accountStatus = (0, services_1.getAccountStatus)(authUser);
    const { showNoAccessModal, toggleNoAccessModal } = (0, hooks_1.useModalDialogContext)();
    const MSG_TEXT = (0, react_1.useMemo)(() => {
        return {
            [utils_1.AccountStatus.UNKNOWN]: t('app.modals.noAccess.description.actionNotAllowedReasonOne'),
            [utils_1.AccountStatus.CREATED]: t('app.modals.noAccess.description.actionNotAllowedReasonTwo'),
            [utils_1.AccountStatus.CONFIRMED]: t('app.modals.noAccess.description.actionNotAllowedReasonThree'),
        };
    }, [t]);
    const onClose = () => {
        toggleNoAccessModal(false);
    };
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppModalDialog, { size: "tiny", open: showNoAccessModal, onClose: onClose, Header: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('app.modals.noAccess.header'), iconProps: { name: 'LOCK' }, dividing: true, dividerProps: { size: 'xsmall' } }), Content: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: MSG_TEXT[accountStatus] }), Actions: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "dark", size: "small", text: t('common.buttons.close'), onClick: onClose, position: "center" }) }));
};
exports.default = NoAccessModal;
//# sourceMappingURL=no-access-modal.js.map