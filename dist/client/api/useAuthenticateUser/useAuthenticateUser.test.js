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
const react_1 = require("react");
const react_2 = require("@testing-library/react");
const dom_1 = require("@testing-library/dom");
const jest_fetch_mock_1 = __importDefault(require("jest-fetch-mock"));
const helpers_1 = require("client/helpers");
const useAuthenticateUser_1 = __importDefault(require("./useAuthenticateUser"));
const mockOnSuccess = jest.fn();
const mockOnError = jest.fn();
const Component = ({ authType }) => {
    const { mutate } = (0, useAuthenticateUser_1.default)({
        authType,
        onSuccess: mockOnSuccess,
        onError: mockOnError,
    });
    (0, react_1.useEffect)(() => {
        if (authType === 'TOKEN') {
            mutate({ token: 'fakeToken' });
        }
        else {
            mutate({ credentials: { username: 'username', password: 'password' } });
        }
    }, [mutate, authType]);
    return null;
};
describe('API / useAuthenticateUser', () => {
    beforeEach(() => {
        mockOnSuccess.mockClear();
        mockOnError.mockClear();
    });
    describe('auth with token', () => {
        it('should return 200 when authenticating with token', () => __awaiter(void 0, void 0, void 0, function* () {
            jest_fetch_mock_1.default.mockResponseOnce(() => Promise.resolve({
                status: 200,
                body: JSON.stringify({
                    user: {
                        _id: '1234',
                    },
                }),
            }));
            (0, react_2.render)((0, jsx_runtime_1.jsx)(helpers_1.WithQueryClientProvider, { children: (0, jsx_runtime_1.jsx)(Component, { authType: "TOKEN" }) }));
            yield (0, dom_1.waitFor)(() => {
                expect(mockOnSuccess).toHaveBeenCalledTimes(1);
            });
            yield (0, dom_1.waitFor)(() => {
                expect(mockOnError).toHaveBeenCalledTimes(0);
            });
        }));
        it('should return 401 when authenticating with token', () => __awaiter(void 0, void 0, void 0, function* () {
            jest_fetch_mock_1.default.mockResponseOnce(() => Promise.resolve({
                status: 401,
                body: JSON.stringify({ msg: { code: 'AUTHENTICATION_FAILED', type: 'warn' } }),
            }));
            (0, react_2.render)((0, jsx_runtime_1.jsx)(helpers_1.WithQueryClientProvider, { children: (0, jsx_runtime_1.jsx)(Component, { authType: "TOKEN" }) }));
            yield (0, dom_1.waitFor)(() => {
                expect(mockOnSuccess).toHaveBeenCalledTimes(0);
            });
            yield (0, dom_1.waitFor)(() => {
                expect(mockOnError).toHaveBeenCalledTimes(1);
            });
        }));
    });
    describe('auth with credentials', () => {
        it('should return 200 when authenticating with credentials', () => __awaiter(void 0, void 0, void 0, function* () {
            jest_fetch_mock_1.default.mockResponseOnce(() => Promise.resolve({
                status: 200,
                body: JSON.stringify({
                    user: {
                        _id: '1234',
                    },
                }),
            }));
            (0, react_2.render)((0, jsx_runtime_1.jsx)(helpers_1.WithQueryClientProvider, { children: (0, jsx_runtime_1.jsx)(Component, { authType: "CREDENTIALS" }) }));
            yield (0, dom_1.waitFor)(() => {
                expect(mockOnSuccess).toHaveBeenCalledTimes(1);
            });
            yield (0, dom_1.waitFor)(() => {
                expect(mockOnError).toHaveBeenCalledTimes(0);
            });
        }));
        it('should return 401 when authenticating with credentials', () => __awaiter(void 0, void 0, void 0, function* () {
            jest_fetch_mock_1.default.mockResponseOnce(() => Promise.resolve({
                status: 401,
                body: JSON.stringify({ msg: { code: 'AUTHENTICATION_FAILED', type: 'warn' } }),
            }));
            (0, react_2.render)((0, jsx_runtime_1.jsx)(helpers_1.WithQueryClientProvider, { children: (0, jsx_runtime_1.jsx)(Component, { authType: "CREDENTIALS" }) }));
            yield (0, dom_1.waitFor)(() => {
                expect(mockOnSuccess).toHaveBeenCalledTimes(0);
            });
            yield (0, dom_1.waitFor)(() => {
                expect(mockOnError).toHaveBeenCalledTimes(1);
            });
        }));
    });
});
//# sourceMappingURL=useAuthenticateUser.test.js.map