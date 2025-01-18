"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("@testing-library/react");
const helpers_1 = require("client/helpers");
const country_autocomplete_1 = __importDefault(require("./country-autocomplete"));
describe('UI building blocks / Form / CountryAutocomplete', () => {
    it('should render', () => {
        (0, react_1.render)((0, jsx_runtime_1.jsx)(helpers_1.WithQueryClientProvider, { children: (0, jsx_runtime_1.jsx)(helpers_1.WithFormProvider, { children: (0, jsx_runtime_1.jsx)(country_autocomplete_1.default, { isLoading: false }) }) }));
    });
});
//# sourceMappingURL=country-autocomplete.test.js.map