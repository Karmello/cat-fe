"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
require("@testing-library/jest-dom");
const jest_fetch_mock_1 = require("jest-fetch-mock");
const utils_1 = require("cat-shared/utils");
global.React = react_1.default;
global.scrollTo = jest.fn();
const mockI18n = {
    language: utils_1.Lang.EN,
};
jest.mock('react-i18next', () => (Object.assign(Object.assign({}, jest.requireActual('react-i18next')), { useTranslation: () => ({
        t: () => '',
        i18n: mockI18n,
    }) })));
window.open = jest.fn();
(0, jest_fetch_mock_1.enableFetchMocks)();
//# sourceMappingURL=test-setup.js.map