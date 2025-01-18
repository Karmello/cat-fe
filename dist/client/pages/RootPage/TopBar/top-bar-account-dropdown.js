"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const utils_1 = require("cat-shared/utils");
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const hooks_1 = require("client/hooks");
const services_1 = require("client/services");
const utils_2 = require("client/utils");
const top_bar_module_scss_1 = __importDefault(require("./top-bar.module.scss"));
require("./top-bar.scss");
const TopBarAccountDropdown = ({ accountStatus, getOnClickHandler }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    const { navigateTo } = (0, hooks_1.usePage)();
    const { closeAllModals } = (0, hooks_1.useModalDialogContext)();
    const { setAuthUser, setSettingsPageState, setBrowseQuestionsPageState } = (0, hooks_1.useAppContext)();
    const onLogoutClick = () => {
        (0, services_1.killUserSocket)();
        (0, services_1.killQuestionSocket)();
        (0, services_1.removeLocalAuthUser)();
        setSettingsPageState({ tabNo: 1 });
        setBrowseQuestionsPageState(state => (Object.assign(Object.assign({}, state), { tabKey: utils_1.Filter.All, user: null, categories: [], search: '', pageNo: 1 })));
        setAuthUser(null);
        closeAllModals();
        navigateTo({ path: '/auth' });
    };
    return ((0, jsx_runtime_1.jsx)(semantic_imports_1.Menu.Menu, { position: "right", children: (0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown, { simple: true, item: true, "aria-label": "account", trigger: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.topBar.menu.label'), color: "light", size: "small" }), children: (0, jsx_runtime_1.jsxs)(semantic_imports_1.Dropdown.Menu, { className: top_bar_module_scss_1.default.menu, children: [accountStatus !== utils_1.AccountStatus.UNKNOWN && ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown.Item, { onClick: getOnClickHandler('/profile'), children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.topBar.menu.items.profile'), color: "light", size: "small" }) }), (0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown.Item, { onClick: getOnClickHandler('/settings'), children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.topBar.menu.items.settings'), color: "light", size: "small" }) })] })), accountStatus !== utils_1.AccountStatus.UNKNOWN ? ((0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown.Item, { onClick: onLogoutClick, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.topBar.menu.items.logout'), color: "light", size: "small" }) })) : ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown.Item, { onClick: getOnClickHandler('/auth', utils_2.FormName.AuthenticationForm), children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.topBar.menu.items.login'), color: "light", size: "small" }) }), (0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown.Item, { onClick: getOnClickHandler('/auth', utils_2.FormName.RegistrationForm), children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.topBar.menu.items.register'), color: "light", size: "small" }) })] }))] }) }) }));
};
exports.default = TopBarAccountDropdown;
//# sourceMappingURL=top-bar-account-dropdown.js.map