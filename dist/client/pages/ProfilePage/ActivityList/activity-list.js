"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const keys_1 = __importDefault(require("lodash/keys"));
const utils_1 = require("cat-shared/utils");
const api_1 = require("client/api");
const services_1 = require("client/services");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const activity_list_module_scss_1 = __importDefault(require("./activity-list.module.scss"));
const CONFIG = {
    createdAt: 'WRITE',
    answeredAt: 'CHECK',
    reportedAt: 'BUG',
};
const ActivityList = () => {
    const { t, i18n } = (0, react_i18next_1.useTranslation)();
    const { data: activityData, isLoading, isFetching } = (0, api_1.useGetUserActivity)();
    const renderActivityItem = (item, i) => {
        const onQuestionLinkClick = () => {
            window.open((0, services_1.getQuestionUrl)(item._id.toString()), '_blank');
        };
        const fieldNames = (0, keys_1.default)(CONFIG);
        const fieldName = (0, keys_1.default)(item).find(k => fieldNames.includes(k) && item[k]);
        const actionText = t('profilePage.activity', { returnObjects: true })[fieldName] +
            ' ' +
            (0, services_1.humanizeFromToNow)(item.createdAt || item.answeredAt || item.reportedAt, i18n.language);
        return ((0, jsx_runtime_1.jsxs)("div", { className: activity_list_module_scss_1.default.activityItem, onClick: onQuestionLinkClick, children: [(0, jsx_runtime_1.jsx)("div", { className: activity_list_module_scss_1.default.iconContainer, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppIcon, { name: CONFIG[fieldName], size: "small" }) }), (0, jsx_runtime_1.jsxs)("div", { className: activity_list_module_scss_1.default.textContent, children: [(0, jsx_runtime_1.jsx)("div", { className: activity_list_module_scss_1.default.linkColumn, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: item.text }) }), (0, jsx_runtime_1.jsx)("div", { className: activity_list_module_scss_1.default.actionColumn, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: actionText, color: "secondary", size: "small" }) })] })] }, i));
    };
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppList, { data: { count: activityData === null || activityData === void 0 ? void 0 : activityData.data.length, data: activityData === null || activityData === void 0 ? void 0 : activityData.data }, renderItem: renderActivityItem, title: t('profilePage.activity.title'), isLoading: isLoading, isFetching: isFetching, pageSize: utils_1.ACTIVITY_LIST_MAX_ITEMS, gridLayoutVariant: "list" }));
};
exports.default = ActivityList;
//# sourceMappingURL=activity-list.js.map