"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const api_1 = require("client/api");
const services_1 = require("client/services");
const services_2 = require("client/services");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const AccountActivationMsg = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { authUser } = (0, hooks_1.useAppContext)();
    const accountStatus = (0, services_1.getAccountStatus)(authUser);
    const { refetch: getActivationLink, isFetching } = (0, api_1.useGetActivationLink)({
        onSuccess: data => {
            if (data === null || data === void 0 ? void 0 : data.msg) {
                (0, services_1.displaySnackBar)(data.msg);
            }
        },
        onError: err => {
            if (err === null || err === void 0 ? void 0 : err.msg) {
                (0, services_1.displaySnackBar)(err.msg);
            }
        },
    });
    const onClick = () => {
        getActivationLink();
    };
    if (!authUser || (0, services_2.isAccountConfirmed)(accountStatus))
        return null;
    return ((0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppSegment, { maxWidth: "small", centered: true, children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppMessageBox, { paragraphs: [t('rootPage.activationBox.description')], buttonNode: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", text: t('rootPage.activationBox.buttons.send'), loading: isFetching, onClick: onClick, position: "center" }) }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "large" })] }));
};
exports.default = AccountActivationMsg;
//# sourceMappingURL=account-activation-msg.js.map