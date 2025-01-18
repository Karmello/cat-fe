"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_i18next_1 = require("react-i18next");
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const top_bar_account_dropdown_1 = __importDefault(require("./top-bar-account-dropdown"));
const top_bar_module_scss_1 = __importDefault(require("./top-bar.module.scss"));
require("./top-bar.scss");
const TopBarMobile = ({ accountStatus, getOnClickHandler }) => {
    const { t } = (0, react_i18next_1.useTranslation)();
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(semantic_imports_1.Menu.Item, { link: true, as: "h4", onClick: getOnClickHandler('/home'), children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.topBar.appNameShort'), color: "highlighted" }) }), (0, jsx_runtime_1.jsx)(semantic_imports_1.Menu.Menu, { children: (0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown, { simple: true, item: true, "aria-label": "browse", trigger: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.topBar.browse.label'), color: "light", size: "small" }), children: (0, jsx_runtime_1.jsxs)(semantic_imports_1.Dropdown.Menu, { className: top_bar_module_scss_1.default.menu, children: [(0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown.Item, { className: top_bar_module_scss_1.default.item, onClick: getOnClickHandler('/random'), children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.topBar.browse.items.random'), color: "light", size: "small" }) }), (0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown.Item, { onClick: getOnClickHandler('/browse'), children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.topBar.browse.items.all'), color: "light", size: "small" }) }), (0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown.Item, { onClick: getOnClickHandler('/create'), children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: t('rootPage.topBar.creator'), color: "light", size: "small" }) })] }) }) }), (0, jsx_runtime_1.jsx)(top_bar_account_dropdown_1.default, { accountStatus: accountStatus, getOnClickHandler: getOnClickHandler })] }));
};
exports.default = TopBarMobile;
//# sourceMappingURL=top-bar-mobile.js.map