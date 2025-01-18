"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const app_loader_1 = __importDefault(require("./app-loader"));
describe('UI building blocks / AppLoader', () => {
    it('should render when "active" prop set to true', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_loader_1.default, { active: true }));
        expect(react_1.screen.queryByTestId('app-loader')).toBeDefined();
    });
});
//# sourceMappingURL=app-loader.test.js.map