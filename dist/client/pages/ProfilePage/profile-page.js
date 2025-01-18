"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const react_i18next_1 = require("react-i18next");
const qs_1 = __importDefault(require("qs"));
const ui_building_blocks_1 = require("client/ui-building-blocks");
const components_1 = require("client/components");
const api_1 = require("client/api");
const hooks_1 = require("client/hooks");
const services_1 = require("client/services");
const badge_1 = __importDefault(require("./Badge/badge"));
const stats_1 = __importDefault(require("./Stats/stats"));
const activity_list_1 = __importDefault(require("./ActivityList/activity-list"));
const profile_page_module_scss_1 = __importDefault(require("./profile-page.module.scss"));
const ProfilePage = () => {
    var _a;
    const { t } = (0, react_i18next_1.useTranslation)();
    const { pathname, search } = (0, react_router_dom_1.useLocation)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const { awsBucketUrl } = (0, hooks_1.useEnvContext)();
    const { setSettingsPageState, authUser } = (0, hooks_1.useAppContext)();
    const { data: profilePageData, refetch, isSuccess, isError } = (0, api_1.useGetUser)();
    (0, react_1.useEffect)(() => {
        if (pathname === '/profile') {
            const { _id } = qs_1.default.parse(search.substring(1));
            if (_id) {
                (0, services_1.removeBlob)((0, services_1.getUserAvatarUrl)(awsBucketUrl, _id.toString()));
            }
            refetch().then(res => {
                var _a;
                if (res.isError && ((_a = res.error) === null || _a === void 0 ? void 0 : _a.msg)) {
                    (0, services_1.displaySnackBar)(res.error.msg);
                    setTimeout(() => {
                        navigateTo({ path: '/home' });
                    });
                }
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search]);
    if (!authUser)
        return null;
    const contextMenuItems = [];
    if (authUser.config.confirmed) {
        contextMenuItems.push({
            label: t('profilePage.contextMenu.changeAvatar'),
            onClick: () => {
                setSettingsPageState({ tabNo: 4 });
                navigateTo({ path: '/settings' });
            },
        });
    }
    contextMenuItems.push({
        label: t('profilePage.contextMenu.updatePersonalDetails'),
        onClick: () => {
            setSettingsPageState({ tabNo: 2 });
            navigateTo({ path: '/settings' });
        },
    });
    const isProfileUserAuthUser = authUser._id.toString() === (profilePageData === null || profilePageData === void 0 ? void 0 : profilePageData.data.user._id.toString());
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { headerProps: {
            text: t('profilePage.header'),
            iconProps: {
                name: 'USER',
            },
            rightSlot: isProfileUserAuthUser ? ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppContextMenu, { items: contextMenuItems, pointing: "top right" })) : null,
        }, children: (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [!isError && ((0, jsx_runtime_1.jsxs)("div", { className: profile_page_module_scss_1.default.grid, children: [(0, jsx_runtime_1.jsx)("div", { className: profile_page_module_scss_1.default.avatarContainer, children: (0, jsx_runtime_1.jsx)(components_1.UserAvatar, { userId: (_a = profilePageData === null || profilePageData === void 0 ? void 0 : profilePageData.data) === null || _a === void 0 ? void 0 : _a.user._id.toString(), size: "large" }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppGridLayout, { variant: "grid", children: [(0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(badge_1.default, { data: profilePageData === null || profilePageData === void 0 ? void 0 : profilePageData.data }) }), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(stats_1.default, { data: profilePageData === null || profilePageData === void 0 ? void 0 : profilePageData.data }) })] }) })] })), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "large" }), isSuccess && (0, jsx_runtime_1.jsx)(activity_list_1.default, {})] }) }));
};
exports.default = ProfilePage;
//# sourceMappingURL=profile-page.js.map