"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const helpers_1 = require("client/helpers");
const new_username_input_1 = __importDefault(require("./new-username-input"));
describe('UI building blocks / Form / NewUsernameInput', () => {
    it('should render', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(helpers_1.WithFormProvider, { children: (0, jsx_runtime_1.jsx)(new_username_input_1.default, { isLoading: false, apiErrors: null }) }));
    });
});
//# sourceMappingURL=new-username-input.test.js.map