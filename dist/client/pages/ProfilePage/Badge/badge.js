"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const api_1 = require("client/api");
const hooks_1 = require("client/hooks");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const services_1 = require("client/services");
const Badge = ({ data }) => {
    const { t, i18n } = (0, react_i18next_1.useTranslation)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const { data: countries } = (0, api_1.useGetCountries)({});
    const { authUser, setBrowseQuestionsPageState } = (0, hooks_1.useAppContext)();
    const onUserQuestionsClick = () => {
        setBrowseQuestionsPageState(state => (Object.assign(Object.assign({}, state), { tabKey: utils_1.Filter.Created, user: data === null || data === void 0 ? void 0 : data.user, pageNo: 1 })));
        navigateTo({ path: '/browse' });
    };
    const accountStatus = (0, services_1.getAccountStatus)(authUser);
    const countryLabel = data &&
        (countries === null || countries === void 0 ? void 0 : countries[i18n.language.toLowerCase()].find(item => item.value === data.user.country).text);
    const src = (0, services_1.getCountryFlagUrl)(data === null || data === void 0 ? void 0 : data.user);
    const isProfileUserAuthUser = authUser._id.toString() === (data === null || data === void 0 ? void 0 : data.user._id.toString());
    const displayEmailConfirmedIcon = isProfileUserAuthUser && (0, services_1.isAccountConfirmed)(accountStatus);
    const timePassed = (0, services_1.humanizeFromToNow)(data === null || data === void 0 ? void 0 : data.user.config.registeredAt, i18n.language);
    const enableGoToQuestionsButton = (0, services_1.isAccountFull)(accountStatus);
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { style: { minHeight: '125px' }, children: [(0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: data === null || data === void 0 ? void 0 : data.user.username, size: "xlarge", iconProps: displayEmailConfirmedIcon
                            ? {
                                name: 'CHECK',
                                popupText: t('profilePage.badge.emailStatus.confirmed'),
                                position: 'right',
                                size: 'large',
                            }
                            : null }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppParagraph, { text: timePassed ? t('profilePage.badge.userSinceInfo', { timePassed }) : '', size: "small", color: "secondary" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "xxsmall" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppPopup, { text: countryLabel, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppImage, { src: src }) })] }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppDivider, { size: "small" }), (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppButton, { variant: "success", text: t('profilePage.buttons.goToQuestions'), disabled: !enableGoToQuestionsButton, onClick: onUserQuestionsClick })] }));
};
exports.default = Badge;
//# sourceMappingURL=badge.js.map