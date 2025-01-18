"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("client/utils");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const footer_module_scss_1 = __importDefault(require("./footer.module.scss"));
const Footer = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const { donationPaymentLink } = (0, hooks_1.useEnvContext)();
    const onAboutMoreClick = () => {
        navigateTo({ path: '/about' });
    };
    const onDonationMoreClick = () => {
        window.open(donationPaymentLink, '_blank');
    };
    const html = document.querySelector('html');
    return ((0, jsx_runtime_1.jsx)("div", { "data-testid": "footer", className: footer_module_scss_1.default.footer, children: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppSectionLayout, { border: true, inverted: html.dataset.theme === utils_1.Theme.light, children: [(0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.footer.section1.header'), centered: true, color: "light", size: "small", decoration: "underlined", marginBottom: "xsmall" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('rootPage.footer.section1.content'), color: "light", size: "small", marginBottom: "small" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "success", text: t('common.buttons.more'), position: "center", size: "small", onClick: onAboutMoreClick })] }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.footer.section2.header'), centered: true, decoration: "underlined", color: "light", size: "small", marginBottom: "xsmall" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('rootPage.footer.section2.content'), color: "light", size: "small", marginBottom: "small" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "info", text: utils_1.APP_EMAIL, position: "center", size: "small", href: 'mailto:' + utils_1.APP_EMAIL })] }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.footer.section3.header'), centered: true, decoration: "underlined", color: "light", size: "small", marginBottom: "xsmall" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t('rootPage.footer.section3.content'), color: "light", size: "small", marginBottom: "small" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppImage, { src: (0, services_1.getAssetUrl)('stripe-logo.png'), width: "225px", height: "58px", alt: "stripe-logo", onClick: onDonationMoreClick, centered: true })] })] }) }));
};
exports.default = Footer;
//# sourceMappingURL=footer.js.map