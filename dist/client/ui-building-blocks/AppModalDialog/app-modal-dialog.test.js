"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const app_modal_dialog_1 = __importDefault(require("./app-modal-dialog"));
const mockCloseAllModals = jest.fn();
jest.mock('client/hooks', () => ({
    useModalDialogContext: () => ({
        closeAllModals: () => mockCloseAllModals(),
    }),
}));
describe('UI building blocks / AppModalDialog', () => {
    it('should not display when "open" prop set to false', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_modal_dialog_1.default, { open: false, onClose: () => null, Content: null }));
        expect(react_1.screen.queryByTestId('app-modal-dialog')).toBeNull();
    });
    it('should display when "open" prop set to true', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(app_modal_dialog_1.default, { open: true, onClose: () => null, Content: null }));
        expect(react_1.screen.queryByTestId('app-modal-dialog')).toBeDefined();
    });
});
//# sourceMappingURL=app-modal-dialog.test.js.map