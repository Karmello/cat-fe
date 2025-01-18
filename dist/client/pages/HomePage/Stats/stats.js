"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_i18next_1 = require("react-i18next");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const helpers_1 = require("client/helpers");
const Stat = ({ count, label }) => {
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: count, size: "xxlarge", centered: true }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: label, centered: true })] }));
};
const Stats = ({ stats }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    return (0, react_1.useMemo)(() => {
        const data = [
            {
                countNum: stats.count.users,
                count: (0, helpers_1.formatNumber)(stats.count.users),
                label: t('homePage.stats.user', { count: stats.count.users }),
            },
            {
                countNum: stats.count.questions,
                count: (0, helpers_1.formatNumber)(stats.count.questions),
                label: t('homePage.stats.question', { count: stats.count.questions }),
            },
            {
                countNum: stats.count.answers,
                count: (0, helpers_1.formatNumber)(stats.count.answers),
                label: t('homePage.stats.answer', { count: stats.count.answers }),
            },
        ];
        return ((0, jsx_runtime_1.jsx)("div", { "data-testid": "home-stats", children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSectionLayout, { autoWrap: true, children: data
                    .sort((a, b) => a.countNum - b.countNum)
                    .map(({ count, label }, i) => ((0, jsx_runtime_1.jsx)(Stat, { count: count, label: label }, i))) }) }));
    }, [stats, t]);
};
Stats.defaultProps = {
    stats: {
        count: {
            users: 0,
            questions: 0,
            answers: 0,
        },
    },
};
exports.default = Stats;
//# sourceMappingURL=stats.js.map