"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const app_divider_1 = __importDefault(require("./app-divider"));
describe('UI building blocks / AppDivider', () => {
    it('should render AppDivider component with default props', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_divider_1.default, {}));
        const appDivider = react_1.screen.getByTestId('app-divider');
        expect(appDivider).toBeInTheDocument();
        expect(appDivider).toHaveClass('appDivider');
        expect(appDivider).toHaveClass('medium');
        expect(appDivider).not.toHaveClass('border');
    });
    it('should render AppDivider component with custom size and border', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_divider_1.default, { size: "small", border: true }));
        const appDivider = react_1.screen.getByTestId('app-divider');
        expect(appDivider).toBeInTheDocument();
        expect(appDivider).toHaveClass('appDivider');
        expect(appDivider).toHaveClass('small');
        expect(appDivider).toHaveClass('border');
    });
});
//# sourceMappingURL=app-divider.test.js.map