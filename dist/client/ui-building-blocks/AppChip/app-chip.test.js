"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const app_chip_1 = __importDefault(require("./app-chip"));
describe('UI building blocks / AppChip', () => {
    it('should render chip with text', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_chip_1.default, { text: "Sample Chip" }));
        const chip = react_1.screen.getByText('Sample Chip');
        expect(chip).toBeInTheDocument();
    });
    it('should render chip with specified variant', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_chip_1.default, { variant: "outlined" }));
        const chip = react_1.screen.getByTestId('app-chip');
        expect(chip).toHaveClass('outlined');
    });
    it('should render chip with specified icon', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_chip_1.default, { iconName: "SEARCH" }));
        const icon = react_1.screen.getByTestId('app-icon');
        expect(icon).toBeInTheDocument();
    });
    it('should call onIconClick handler when icon is clicked', () => {
        const handleIconClick = jest.fn();
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_chip_1.default, { iconName: "SEARCH", onIconClick: handleIconClick }));
        const icon = react_1.screen.getByTestId('app-icon');
        react_1.fireEvent.click(icon);
        expect(handleIconClick).toHaveBeenCalled();
    });
    it('should render centered chip', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_chip_1.default, { centered: true }));
        const chip = react_1.screen.getByTestId('app-chip');
        expect(chip).toHaveClass('center');
    });
});
//# sourceMappingURL=app-chip.test.js.map