"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("client/utils");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const Payment = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { fullAccountPaymentLink } = (0, hooks_1.useEnvContext)();
    const { authUser } = (0, hooks_1.useAppContext)();
    const onMakePaymentBtnClick = () => {
        window.open(fullAccountPaymentLink, '_blank');
    };
    const onTransactionDetailsBtnClick = () => {
        window.open(authUser.config.payment.data.object.receipt_url, '_blank');
    };
    return ((0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppSegment, { centered: true, children: [(0, jsx_runtime_1.jsx)("a", { rel: "noreferrer", href: utils_1.STRIPE_HOME_PAGE, target: "_blank", children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppImage, { src: (0, services_1.getAssetUrl)('stripe-logo.png'), width: "350px", height: "85px", centered: true }) }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "large" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "outlined", text: authUser.config.payment
                    ? t('settingsPage.payment.buttons.seeTransactionDetails')
                    : t('settingsPage.payment.buttons.makePayment'), iconName: authUser.config.payment ? 'CHECK' : undefined, onClick: authUser.config.payment ? onTransactionDetailsBtnClick : onMakePaymentBtnClick, position: "center" })] }));
};
exports.default = Payment;
//# sourceMappingURL=payment.js.map