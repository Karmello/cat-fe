"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const api_1 = require("client/api");
const components_1 = require("client/components");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const hooks_1 = require("client/hooks");
const UsersList = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const { authUser } = (0, hooks_1.useAppContext)();
    const { data, isLoading, isFetching } = (0, api_1.useGetTopUsers)();
    const renderItem = (user) => {
        const _id = user._id.toString();
        const onAvatarClick = () => {
            navigateTo({
                path: '/profile',
                query: { _id },
            });
        };
        return ((0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(components_1.UserAvatar, { userId: _id, popupContent: user.username, onClick: authUser ? onAvatarClick : undefined, rounded: true }) }, _id));
    };
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppList, { data: data, renderItem: renderItem, title: t('homePage.topUsers.header'), isLoading: isLoading || isFetching, isFetching: isFetching }));
};
exports.default = UsersList;
//# sourceMappingURL=users-list.js.map