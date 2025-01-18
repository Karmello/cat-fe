"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const app_date_picker_1 = __importDefault(require("./app-date-picker"));
describe('UI building blocks / AppDatePicker', () => {
    const mockOnChange = jest.fn();
    beforeEach(() => {
        jest.clearAllMocks();
    });
    it('should render the label', () => {
        const label = 'Test Label';
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_date_picker_1.default, { label: label, minDate: new Date(), value: "", onChange: mockOnChange }));
        expect(react_1.screen.getByText(label)).toBeInTheDocument();
    });
    it('should render the datepicker', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_date_picker_1.default, { label: "Test Label", minDate: new Date(), value: "", onChange: mockOnChange }));
        expect(react_1.screen.getByRole('textbox')).toBeInTheDocument();
    });
    it('should disable the datepicker when disabled prop is true', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_date_picker_1.default, { label: "Test Label", minDate: new Date(), value: "", onChange: mockOnChange, disabled: true }));
        expect(react_1.screen.getByRole('textbox')).toBeDisabled();
    });
    it('should display error message when error prop is provided', () => {
        const error = 'Test Error';
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_date_picker_1.default, { label: "Test Label", minDate: new Date(), value: "", onChange: mockOnChange, error: error }));
        expect(react_1.screen.getByText('Test Label ' + error)).toBeInTheDocument();
    });
});
//# sourceMappingURL=app-date-picker.test.js.map