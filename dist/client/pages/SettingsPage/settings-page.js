"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_query_1 = require("@tanstack/react-query");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const services_1 = require("client/services");
const hooks_1 = require("client/hooks");
const app_settings_form_1 = __importDefault(require("./AppSettingsForm/app-settings-form"));
const update_user_details_form_1 = __importDefault(require("./UpdateUserDetailsForm/update-user-details-form"));
const deactivate_account_form_1 = __importDefault(require("./DeactivateAccountForm/deactivate-account-form"));
const update_password_form_1 = __importDefault(require("./UpdatePasswordForm/update-password-form"));
const upload_avatar_form_1 = __importDefault(require("./UploadAvatarForm/upload-avatar-form"));
const payment_1 = __importDefault(require("./Payment/payment"));
const SettingsPage = () => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const queryClient = (0, react_query_1.useQueryClient)();
    const { authUser, settingsPageState: { tabNo }, setSettingsPageState, } = (0, hooks_1.useAppContext)();
    const accountStatus = (0, services_1.getAccountStatus)(authUser);
    const onTabSwitch = (0, react_1.useCallback)((tabNo) => {
        return () => {
            if (!queryClient.isFetching() && !queryClient.isMutating()) {
                setSettingsPageState({ tabNo });
                return true;
            }
            return false;
        };
    }, [queryClient, setSettingsPageState]);
    const accountConfirmed = (0, services_1.isAccountConfirmed)(accountStatus);
    const menuItems = (0, react_1.useMemo)(() => {
        var _a;
        if (!authUser)
            return [];
        return [
            {
                label: t('settingsPage.tabs.appSettings'),
                onClick: onTabSwitch(1),
            },
            {
                label: t('settingsPage.tabs.personalDetails'),
                onClick: onTabSwitch(2),
            },
            {
                label: t('settingsPage.tabs.password'),
                onClick: onTabSwitch(3),
            },
            {
                label: t('settingsPage.tabs.profilePicture'),
                onClick: onTabSwitch(4),
                disabled: !accountConfirmed,
            },
            {
                label: t('settingsPage.tabs.payment'),
                onClick: onTabSwitch(5),
                disabled: !accountConfirmed,
                hide: ((_a = authUser.config.payment) === null || _a === void 0 ? void 0 : _a.type) === utils_1.AccountStatus.FREE,
            },
            {
                label: t('settingsPage.tabs.deactivation'),
                onClick: onTabSwitch(6),
            },
        ];
    }, [accountConfirmed, authUser, onTabSwitch, t]);
    if (!authUser)
        return null;
    return ((0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppSegment, { headerProps: {
            text: t('settingsPage.header'),
            iconProps: {
                name: 'SETTING',
            },
        }, centered: true, children: (0, jsx_runtime_1.jsxs)(ui_building_blocks_1.AppFluidMenu, { menuItems: menuItems, defaultItemIndex: tabNo - 1, children: [(0, jsx_runtime_1.jsx)(app_settings_form_1.default, {}), (0, jsx_runtime_1.jsx)(update_user_details_form_1.default, {}), (0, jsx_runtime_1.jsx)(update_password_form_1.default, {}), (0, jsx_runtime_1.jsx)(upload_avatar_form_1.default, { userId: authUser._id.toString() }), (0, jsx_runtime_1.jsx)(payment_1.default, {}), (0, jsx_runtime_1.jsx)(deactivate_account_form_1.default, {})] }) }));
};
exports.default = SettingsPage;
//# sourceMappingURL=settings-page.js.map