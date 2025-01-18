"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const hooks_1 = require("client/hooks");
const no_access_modal_1 = __importDefault(require("./no-access-modal"));
describe('NoAccessModal', () => {
    it('should render', () => __awaiter(void 0, void 0, void 0, function* () {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(hooks_1.ModalDialogContextProvider, { value: { showNoAccessModal: true }, children: (0, jsx_runtime_1.jsx)(no_access_modal_1.default, {}) }));
        yield (0, react_1.waitFor)(() => {
            react_1.screen.getAllByTestId('app-modal-dialog');
        });
    }));
});
//# sourceMappingURL=no-access-modal.test.js.map