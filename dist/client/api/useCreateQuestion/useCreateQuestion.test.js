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
const utils_1 = require("cat-shared/utils");
const helpers_1 = require("client/helpers");
const useCreateQuestion_1 = __importDefault(require("./useCreateQuestion"));
const payload = {
    type: utils_1.QuestionType.SingleChoice,
    category: 'sport',
    text: 'Ronaldo or Messi ?',
    options: ['CR9', 'Leo'],
};
const Component = () => {
    const { mutate } = (0, useCreateQuestion_1.default)();
    (0, react_1.useEffect)(() => {
        mutate(payload);
    }, [mutate]);
    return null;
};
const url = '/api/question/create';
const req = {
    body: JSON.stringify(payload),
    headers: {
        'Content-Type': 'application/json',
        'cat-x-auth-token': '',
        language: 'EN',
    },
    method: 'POST',
};
describe('API / useCreateQuestion', () => {
    beforeEach(() => {
        jest_fetch_mock_1.default.mockClear();
    });
    it('should return 200', () => __awaiter(void 0, void 0, void 0, function* () {
        jest_fetch_mock_1.default.mockResponseOnce(() => Promise.resolve({
            status: 200,
            body: JSON.stringify({
                question: Object.assign({ _id: '651db4b31dc03376a935fe88', createdAt: 1696445619937, creatorId: '5f1323de496a686a844eb086' }, payload),
                msg: {
                    code: 'QUESTION_CREATED',
                    type: 'success',
                },
            }),
        }));
        (0, react_2.render)((0, jsx_runtime_1.jsx)(helpers_1.WithQueryClientProvider, { children: (0, jsx_runtime_1.jsx)(Component, {}) }));
        yield (0, dom_1.waitFor)(() => {
            expect(jest_fetch_mock_1.default).toHaveBeenCalledWith(url, expect.objectContaining(req));
        });
    }));
    it('should return 400', () => __awaiter(void 0, void 0, void 0, function* () {
        jest_fetch_mock_1.default.mockResponseOnce(() => Promise.resolve({
            status: 400,
            body: JSON.stringify({ msg: { code: 'SOMETHING_WENT_WRONG', type: 'error' } }),
        }));
        (0, react_2.render)((0, jsx_runtime_1.jsx)(helpers_1.WithQueryClientProvider, { children: (0, jsx_runtime_1.jsx)(Component, {}) }));
        yield (0, dom_1.waitFor)(() => {
            expect(jest_fetch_mock_1.default).toHaveBeenCalledWith(url, expect.objectContaining(req));
        });
    }));
});
//# sourceMappingURL=useCreateQuestion.test.js.map