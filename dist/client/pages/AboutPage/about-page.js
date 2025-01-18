"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const AboutPage = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    return ((0, jsx_runtime_1.jsx)("div", { "data-testid": "about-page", children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { maxWidth: "large", centered: true, children: t('aboutPage.sections', { returnObjects: true }).map((section, i) => {
                return ((0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { headerProps: {
                            text: section.header,
                            marginBottom: 'small',
                            iconProps: {
                                name: section.icon,
                            },
                        }, marginBottom: "medium", children: section.content.map((p, i) => ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: p, size: "small", marginBottom: "xsmall" }, i))) }) }, i));
            }) }) }));
};
exports.default = (0, react_1.memo)(AboutPage);
//# sourceMappingURL=about-page.js.map