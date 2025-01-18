"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const hooks_1 = require("client/hooks");
const app_form_select_1 = __importDefault(require("./app-form-select"));
describe('UI building blocks / AppFormSelect', () => {
    const options = [
        { value: 'option1', text: 'Option 1' },
        { value: 'option2', text: 'Option 2' },
        { value: 'option3', text: 'Option 3' },
    ];
    it('should render select with label', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_form_select_1.default, { label: "Select an option", value: "", options: options, onChange: () => null }));
        const label = react_1.screen.getByText('Select an option');
        expect(label).toBeInTheDocument();
    });
    it('should render select with options', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_form_select_1.default, { label: "Select an option", value: "", options: options, onChange: () => null }));
        const option1 = react_1.screen.getByText('Option 1');
        const option2 = react_1.screen.getByText('Option 2');
        const option3 = react_1.screen.getByText('Option 3');
        expect(option1).toBeInTheDocument();
        expect(option2).toBeInTheDocument();
        expect(option3).toBeInTheDocument();
    });
    it('should call onChange handler when select value changes', () => {
        const handleChange = jest.fn();
        (0, react_1.render)((0, jsx_runtime_1.jsx)(hooks_1.AppContextProvider, { children: (0, jsx_runtime_1.jsx)(app_form_select_1.default, { label: "Select", value: "option1", options: options, onChange: handleChange }) }));
        const select = react_1.screen.getByTestId('app-form-select');
        select.click();
        const option2 = (0, react_1.within)(select).getByText('Option 2');
        option2.click();
        expect(handleChange).toHaveBeenCalled();
    });
    it('should show error message when error prop is provided', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_form_select_1.default, { label: "Country", value: "", options: options, onChange: () => null, error: "is required" }));
        const error = react_1.screen.getByText('Country is required');
        expect(error).toBeInTheDocument();
    });
    it('should show select on the left by default', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_form_select_1.default, { label: "Select an option", value: "", options: options, onChange: () => null }));
        const select = react_1.screen.getByTestId('app-form-select');
        expect(select).toHaveClass('left');
    });
    it('should show select on the right when position prop is set to "right"', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_form_select_1.default, { label: "Select an option", value: "", options: options, onChange: () => null, position: "right" }));
        const select = react_1.screen.getByTestId('app-form-select');
        expect(select).toHaveClass('right');
    });
});
//# sourceMappingURL=app-form-select.test.js.map