"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const app_context_menu_1 = __importDefault(require("./app-context-menu"));
describe('UI building blocks / AppContextMenu', () => {
    it('should render menu with two items', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_context_menu_1.default, { items: [
                { label: 'Menu item 1', onClick: () => null },
                { label: 'Menu item 2', onClick: () => null },
            ] }));
        expect(react_1.screen.queryByTestId('app-context-menu')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('app-context-menu-item')).toHaveLength(2);
    });
    it('should render menu with label and two items', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_context_menu_1.default, { label: "Label", items: [
                { label: 'Menu item 1', onClick: () => null },
                { label: 'Menu item 2', onClick: () => null },
            ] }));
        expect(react_1.screen.queryByTestId('app-context-menu')).toBeDefined();
        expect(react_1.screen.queryByText('Label')).toBeDefined();
        expect(react_1.screen.queryAllByTestId('app-context-menu-item')).toHaveLength(2);
    });
});
//# sourceMappingURL=app-context-menu.test.js.map