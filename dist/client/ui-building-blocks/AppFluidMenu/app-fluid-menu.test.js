"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const app_fluid_menu_1 = __importDefault(require("./app-fluid-menu"));
const mockOnMenuItemClick = jest.fn();
describe('UI building blocks / AppFluidMenu', () => {
    it('should render default menu with multiple children', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsxs)(app_fluid_menu_1.default, { menuItems: [
                {
                    label: 'Menu item 1',
                    icon: 'bug',
                    onClick: () => null,
                },
                {
                    label: 'Menu item 2',
                    icon: 'bug',
                    onClick: () => null,
                },
            ], defaultItemIndex: 0, children: [(0, jsx_runtime_1.jsx)("div", { children: "content 1" }), (0, jsx_runtime_1.jsx)("div", { children: "content 2" })] }));
        expect(react_1.screen.queryByTestId('app-fluid-menu')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('menu-item')).toHaveLength(2);
    });
    it('should render default menu with multiple children and one menu item disabled', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsxs)(app_fluid_menu_1.default, { menuItems: [
                {
                    label: 'Menu item 1',
                    icon: 'bug',
                    onClick: () => null,
                },
                {
                    label: 'Menu item 2',
                    icon: 'bug',
                    onClick: () => null,
                    disabled: true,
                },
            ], defaultItemIndex: 0, children: [(0, jsx_runtime_1.jsx)("div", { children: "content 1" }), (0, jsx_runtime_1.jsx)("div", { children: "content 2" })] }));
        expect(react_1.screen.queryByTestId('app-fluid-menu')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('menu-item')).toHaveLength(2);
    });
    it('should render default menu with multiple children and one menu item hidden', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsxs)(app_fluid_menu_1.default, { menuItems: [
                {
                    label: 'Menu item 1',
                    icon: 'bug',
                    onClick: () => null,
                },
                {
                    label: 'Menu item 2',
                    icon: 'bug',
                    onClick: () => null,
                    hide: true,
                },
            ], defaultItemIndex: 0, children: [(0, jsx_runtime_1.jsx)("div", { children: "content 1" }), (0, jsx_runtime_1.jsx)("div", { children: "content 2" })] }));
        expect(react_1.screen.queryByTestId('app-fluid-menu')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('menu-item')).toHaveLength(1);
    });
    it('should render default menu and call "onClick" function', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsxs)(app_fluid_menu_1.default, { menuItems: [
                {
                    label: 'Menu item 1',
                    icon: 'bug',
                    onClick: () => mockOnMenuItemClick(),
                },
                {
                    label: 'Menu item 2',
                    icon: 'bug',
                    onClick: () => mockOnMenuItemClick(),
                },
            ], defaultItemIndex: 0, children: [(0, jsx_runtime_1.jsx)("div", { children: "content 1" }), (0, jsx_runtime_1.jsx)("div", { children: "content 2" })] }));
        expect(react_1.screen.queryByTestId('app-fluid-menu')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('menu-item')).toHaveLength(2);
        react_1.fireEvent.click((0, react_1.within)(react_1.screen.getAllByTestId('menu-item')[0]).getByRole('button'));
        expect(mockOnMenuItemClick).toHaveBeenCalledTimes(1);
    });
    it('should render default menu with an image', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsxs)(app_fluid_menu_1.default, { menuItems: [
                {
                    label: 'Menu item 1',
                    icon: 'bug',
                    onClick: () => null,
                },
                {
                    label: 'Menu item 2',
                    icon: 'bug',
                    onClick: () => null,
                },
            ], defaultItemIndex: 0, children: [(0, jsx_runtime_1.jsx)("div", { children: "content 1" }), (0, jsx_runtime_1.jsx)("div", { children: "content 2" })] }));
        expect(react_1.screen.queryByTestId('app-fluid-menu')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('menu-item')).toHaveLength(2);
        expect(react_1.screen.queryByTestId('image-container')).toBeDefined();
    });
});
//# sourceMappingURL=app-fluid-menu.test.js.map