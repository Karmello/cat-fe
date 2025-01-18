"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const helpers_1 = require("client/helpers");
const sex_checkbox_1 = __importDefault(require("./sex-checkbox"));
describe('UI building blocks / Form / SexCheckbox', () => {
    it('should render', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(helpers_1.WithFormProvider, { children: (0, jsx_runtime_1.jsx)(sex_checkbox_1.default, { isLoading: false }) }));
    });
});
//# sourceMappingURL=sex-checkbox.test.js.map