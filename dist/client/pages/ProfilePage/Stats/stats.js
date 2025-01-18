"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const helpers_1 = require("client/helpers");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const Stat = ({ count, dictPath }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: (0, helpers_1.formatNumber)(count), size: "xxlarge", centered: true }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: t(dictPath, { count }), centered: true })] }));
};
const Stats = ({ data }) => {
    const items = [
        {
            count: data === null || data === void 0 ? void 0 : data.count.answers,
            dictPath: 'profilePage.stats.answer',
        },
        {
            count: data === null || data === void 0 ? void 0 : data.count.questions,
            dictPath: 'profilePage.stats.question',
        },
    ];
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSectionLayout, { autoWrap: true, children: items
            .sort((a, b) => b.count - a.count)
            .map(({ count, dictPath }, i) => ((0, jsx_runtime_1.jsx)(Stat, { count: count, dictPath: dictPath }, i))) }));
};
Stats.defaultProps = {
    data: {
        count: {
            questions: 0,
            answers: 0,
        },
    },
};
exports.default = Stats;
//# sourceMappingURL=stats.js.map