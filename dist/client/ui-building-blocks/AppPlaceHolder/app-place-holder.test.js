"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const utils_1 = require("client/utils");
const app_place_holder_1 = __importDefault(require("./app-place-holder"));
describe('UI building blocks / AppPlaceHolder', () => {
    it('should render children when loading is false', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_place_holder_1.default, { loading: false, children: (0, jsx_runtime_1.jsx)("div", { children: "Child Component" }) }));
        const childComponent = react_1.screen.getByText('Child Component');
        expect(childComponent).toBeInTheDocument();
    });
    it('should render Placeholder component when loading is true', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_place_holder_1.default, { loading: true, children: (0, jsx_runtime_1.jsx)("div", { children: "Child Component" }) }));
        const placeholder = react_1.screen.getByTestId('app-placeholder');
        expect(placeholder).toBeInTheDocument();
        expect(placeholder).toHaveClass('appPlaceHolder');
    });
    it('should render Placeholder component with custom width', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_place_holder_1.default, { loading: true, width: "50%", children: (0, jsx_runtime_1.jsx)("div", { children: "Child Component" }) }));
        const placeholder = react_1.screen.getByTestId('app-placeholder');
        expect(placeholder).toBeInTheDocument();
        expect(placeholder).toHaveStyle({ width: '50%' });
    });
    it('should render Placeholder component with custom theme', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_place_holder_1.default, { loading: true, theme: utils_1.Theme.dark, children: (0, jsx_runtime_1.jsx)("div", { children: "Child Component" }) }));
        const placeholder = react_1.screen.getByTestId('app-placeholder');
        expect(placeholder).toBeInTheDocument();
        expect(placeholder).toHaveClass('appPlaceHolder');
        expect(placeholder).toHaveClass('inverted');
    });
});
//# sourceMappingURL=app-place-holder.test.js.map