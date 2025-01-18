"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const isArray_1 = __importDefault(require("lodash/isArray"));
const __1 = require("..");
const app_fluid_menu_module_scss_1 = __importDefault(require("./app-fluid-menu.module.scss"));
const AppFluidMenu = ({ children, menuItems = [], defaultItemIndex = -1 }) => {
    const [activeItemIndex, setActiveItemIndex] = (0, react_1.useState)(defaultItemIndex);
    return ((0, jsx_runtime_1.jsxs)("div", { "data-testid": "app-fluid-menu", className: app_fluid_menu_module_scss_1.default.appFluidMenu, children: [menuItems.length ? ((0, jsx_runtime_1.jsx)("div", { className: app_fluid_menu_module_scss_1.default.menu, children: (0, jsx_runtime_1.jsx)(__1.AppGroup, { fullWidth: true, alignment: "vertical", gapSize: "xxsmall", children: menuItems.map(({ label, disabled, hide, onClick }, i) => {
                        if (hide)
                            return null;
                        const onItemClick = () => {
                            if (onClick(i)) {
                                setActiveItemIndex(i);
                            }
                        };
                        const isActive = activeItemIndex !== -1 && i === activeItemIndex;
                        return ((0, jsx_runtime_1.jsx)("div", { "data-testid": "menu-item", children: (0, jsx_runtime_1.jsx)(__1.AppButton, { variant: isActive ? 'outlined' : 'blank', size: "small", "data-testid": "fluid-menu-btn", fullWidth: true, textPosition: "left", disabled: disabled, text: label, onClick: onItemClick }) }, i));
                    }) }) })) : null, (0, jsx_runtime_1.jsx)("div", { className: app_fluid_menu_module_scss_1.default.content, children: (0, isArray_1.default)(children) ? (children.map((child, i) => i === activeItemIndex && ((0, jsx_runtime_1.jsx)("div", { className: app_fluid_menu_module_scss_1.default.childrenContainer, children: child }, i)))) : ((0, jsx_runtime_1.jsx)("div", { className: app_fluid_menu_module_scss_1.default.childrenContainer, children: children })) })] }));
};
exports.default = AppFluidMenu;
//# sourceMappingURL=app-fluid-menu.js.map