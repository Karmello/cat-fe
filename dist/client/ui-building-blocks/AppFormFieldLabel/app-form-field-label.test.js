"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const app_form_field_label_1 = __importDefault(require("./app-form-field-label"));
describe('UI building blocks / AppFormFieldLabel', () => {
    it('should render AppFormFieldLabel component with default props', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_form_field_label_1.default, { label: "Test Label", error: "" }));
        const appFormFieldLabel = react_1.screen.getByText('Test Label');
        expect(appFormFieldLabel).toBeInTheDocument();
    });
    it('should render AppFormFieldLabel component with error prop', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_form_field_label_1.default, { label: "Test Label", error: "Error Message" }));
        const appFormFieldLabel = react_1.screen.getByText('Test Label Error Message');
        expect(appFormFieldLabel).toBeInTheDocument();
    });
});
//# sourceMappingURL=app-form-field-label.test.js.map