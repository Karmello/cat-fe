"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const semantic_imports_1 = require("client/semantic-imports");
const ui_building_blocks_1 = require("client/ui-building-blocks");
const app_context_menu_module_scss_1 = __importDefault(require("./app-context-menu.module.scss"));
require("./app-context-menu.scss");
const AppContextMenu = ({ label, items, isLoading = false, isDisabled = false, style = {}, pointing = 'top left', }) => {
    return (0, react_1.useMemo)(() => {
        const disabled = isLoading || isDisabled || !items.length || !items.some(item => !item.hide);
        return ((0, jsx_runtime_1.jsx)("div", { className: "appContextMenu", children: (0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown, { "data-testid": "app-context-menu", compact: true, button: true, icon: label ? 'dropdown' : 'ellipsis horizontal', text: label, pointing: pointing, loading: isLoading, disabled: disabled, style: style, className: app_context_menu_module_scss_1.default.dropdown, children: (0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown.Menu, { className: app_context_menu_module_scss_1.default.menu, children: items
                        .filter(item => !item.hide)
                        .map((item, i) => ((0, jsx_runtime_1.jsx)(semantic_imports_1.Dropdown.Item, { "data-testid": "app-context-menu-item", disabled: item.disabled, onClick: item.onClick, children: (0, jsx_runtime_1.jsx)(ui_building_blocks_1.AppHeader, { text: item.label, size: "small", color: "inverted" }) }, i))) }) }) }));
    }, [items, isLoading, isDisabled, label, pointing, style]);
};
exports.default = AppContextMenu;
//# sourceMappingURL=app-context-menu.js.map