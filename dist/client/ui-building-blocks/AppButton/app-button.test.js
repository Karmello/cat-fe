"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const app_button_1 = __importDefault(require("./app-button"));
describe('UI building blocks / AppButton', () => {
    it('should render button with text', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_button_1.default, { text: "Click me" }));
        const button = react_1.screen.getByText('Click me');
        expect(button).toBeInTheDocument();
    });
    it('should render button with icon', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_button_1.default, { iconName: "SEARCH" }));
        const icon = react_1.screen.getByTestId('app-button-icon');
        expect(icon).toBeInTheDocument();
    });
    it('should render button with icon on the right', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_button_1.default, { iconName: "SEARCH", iconPosition: "right" }));
        const icon = react_1.screen.getByTestId('app-button-icon');
        expect(icon).toBeInTheDocument();
    });
    it('should render button with specified variant', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_button_1.default, { variant: "outlined" }));
        const button = react_1.screen.getByTestId('app-button');
        expect(button).toHaveClass('outlined');
    });
    it('should render button with specified position', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_button_1.default, { position: "right" }));
        const button = react_1.screen.getByTestId('app-button');
        expect(button).toHaveClass('right');
    });
    it('should render button with specified text position', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_button_1.default, { textPosition: "right" }));
        const button = react_1.screen.getByTestId('app-button');
        expect(button).toHaveClass('textPosition_right');
    });
    it('should render button with data-testid attribute', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_button_1.default, { dataTestId: "custom-button" }));
        const button = react_1.screen.getByTestId('custom-button');
        expect(button).toBeInTheDocument();
    });
    it('should render button with aria-label attribute', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_button_1.default, { ariaLabel: "Search" }));
        const button = react_1.screen.getByLabelText('Search');
        expect(button).toBeInTheDocument();
    });
    it('should call onClick handler when button is clicked', () => {
        const handleClick = jest.fn();
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_button_1.default, { onClick: handleClick }));
        const button = react_1.screen.getByTestId('app-button');
        react_1.fireEvent.click(button);
        expect(handleClick).toHaveBeenCalled();
    });
    it('should render disabled button', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_button_1.default, { disabled: true }));
        const button = react_1.screen.getByTestId('app-button');
        expect(button).toBeDisabled();
    });
    it('should render loading button', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_button_1.default, { iconName: "SEARCH", loading: true }));
        const icon = react_1.screen.getByTestId('app-button-icon');
        expect(icon).not.toBeVisible();
    });
});
//# sourceMappingURL=app-button.test.js.map